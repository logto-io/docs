import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { ESLint } from 'eslint';
import { execa } from 'execa';
import { load } from 'js-yaml';

import {
  normalizeTranslatedMdx,
  normalizeTranslatedMdxAfterAutofix,
  restoreDocumentId,
} from './translate.normalize.mjs';
import { prepareTranslatedMdx } from './translate.validate.mjs';

const filePath =
  'i18n/ja/docusaurus-plugin-content-docs/current/end-user-flows/mfa/trusted-devices.mdx';
const broken = `<CloudLink to="/user">
  コンソール > ユーザー管理
</CloudLink> でユーザーを開き、その信頼済みデバイスを表示・削除できます。信頼済みデバイスを削除しても、今後のサインインにのみ影響し、現在のアクティブセッションは終了しません。
`;
const lint = new ESLint();
const autofix = new ESLint({ fix: true });

test('preserves the source document ID without replacing translated titles or example IDs', () => {
  const source = '---\nid: built-in-email-service\ntitle: Email service\n---\n';
  const body = '\n```yaml\nid: example\n```\n';
  const translated = `---\nid: 내장-이메일-서비스\ntitle: 이메일 서비스\n---\n${body}`;
  const expected = translated.replace('내장-이메일-서비스', 'built-in-email-service');
  assert.equal(restoreDocumentId(source, translated), expected);
  assert.equal(restoreDocumentId(source, expected), expected);
  assert.equal(restoreDocumentId(source, body), body);
  assert.equal(restoreDocumentId(body, translated), translated);
});

test('quotes translated front matter starting with inline code without touching the body', async () => {
  const description = '`acr_values` と `max_age` を使って "MFA" を要求します。';
  const body = '\n\n```yaml\ndescription: `example`\n```\n';
  const input = `---\nsidebar_position: 3.5\ndescription: ${description}\n---${body}`;

  for (const normalize of [normalizeTranslatedMdx, normalizeTranslatedMdxAfterAutofix]) {
    const output = normalize(input);
    assert.deepEqual(load(output.split('---')[1]), { sidebar_position: 3.5, description });
    assert.ok(output.endsWith(body));
    assert.equal(normalize(output), output);
  }

  const prepared = await prepareTranslatedMdx(input, filePath);
  assert.equal(load(prepared.split('---')[1]).description, description);
  assert.equal(await prepareTranslatedMdx(prepared, filePath), prepared);
});

test('quotes indented front matter values containing YAML colon separators', async () => {
  const description =
    'Next.js es un framework de React para producción: facilita la creación de aplicaciones.';
  const body = '\n\n```yaml\nsidebar_custom_props:\n  description: foo: bar\n```\n';
  const input = [
    '---',
    'slug: /quick-starts/next',
    'sidebar_custom_props:',
    "  darkLogoFilename: 'next-dark.svg'",
    `  description: ${description}`,
    `---${body}`,
  ].join('\n');

  for (const normalize of [normalizeTranslatedMdx, normalizeTranslatedMdxAfterAutofix]) {
    const output = normalize(input);
    assert.deepEqual(load(output.split('---')[1]), {
      slug: '/quick-starts/next',
      sidebar_custom_props: {
        darkLogoFilename: 'next-dark.svg',
        description,
      },
    });
    assert.ok(output.endsWith(body));
    assert.equal(normalize(output), output);
  }

  const prepared = await prepareTranslatedMdx(input, filePath);
  assert.equal(load(prepared.split('---')[1]).sidebar_custom_props.description, description);
  assert.equal(await prepareTranslatedMdx(prepared, filePath), prepared);
});

test('repairs root-prefixed same-page anchor links without touching unrelated root anchors', () => {
  const input = [
    '### Authorize your backend \\{#authorize-your-backend-in-logto}',
    '',
    'See [backend setup](/#authorize-your-backend-in-logto) and [home](/#other-section).',
    '',
    '```md',
    '[example](/#authorize-your-backend-in-logto)',
    '```',
  ].join('\n');
  const expected = input.replace(
    '[backend setup](/#authorize-your-backend-in-logto)',
    '[backend setup](#authorize-your-backend-in-logto)'
  );

  for (const normalize of [normalizeTranslatedMdx, normalizeTranslatedMdxAfterAutofix]) {
    assert.equal(normalize(input), expected);
    assert.equal(normalize(expected), expected);
  }
});

test('only syncs heading IDs when the translated heading structure matches', async (t) => {
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'heading-ids-'));
  t.after(async () => fs.rm(cwd, { recursive: true, force: true }));
  const source = path.join(cwd, 'docs/request.mdx');
  const target = path.join(cwd, 'i18n/fr/docusaurus-plugin-content-docs/current/request.mdx');
  await fs.mkdir(path.dirname(source), { recursive: true });
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(source, '## Delivery\n### Order\n## Events\n');

  const stale = '## Livraison\n## Événements \\{#events}\n';
  const matching = '## Livraison\n### Ordre\n## Événements\n';
  const wrongLevel = matching.replace('###', '##');
  for (const [input, expected] of [
    [stale, stale],
    [wrongLevel, wrongLevel],
    [matching, '## Livraison \\{#delivery}\n### Ordre \\{#order}\n## Événements \\{#events}\n'],
  ]) {
    await fs.writeFile(target, input);
    await execa(process.execPath, [path.resolve('write-heading-ids.mjs')], { cwd });
    assert.equal(await fs.readFile(target, 'utf8'), expected);
  }
});

test('PR 1495: repairs both paragraph and list components through the complete autofix cycle', async () => {
  const [original] = await lint.lintText(broken, { filePath });
  assert.ok(original.errorCount > 0);

  for (const prefix of ['', '- ', '1. ']) {
    const input = prefix + broken;
    for (const normalize of [normalizeTranslatedMdx, normalizeTranslatedMdxAfterAutofix]) {
      const normalized = normalize(input);
      assert.match(normalized, /prettier-ignore/);
      assert.equal(normalize(normalized), normalized);
      const [fixed] = await autofix.lintText(normalized, { filePath });
      const final = normalizeTranslatedMdxAfterAutofix(fixed.output ?? normalized);
      const [result] = await lint.lintText(final, { filePath });
      assert.equal(result.errorCount, 0, JSON.stringify(result.messages));
      assert.equal(final, normalized);
    }
    const prepared = await prepareTranslatedMdx(input, filePath);
    assert.equal(await prepareTranslatedMdx(prepared, filePath), prepared);
  }
});

test('protects fenced examples, mismatched nested markers, and unterminated fences', () => {
  const example = `${broken}\n### Title{slug} \\{#slug}\n[webhook](Grant.LimitExceeded) (/events)\nnonbreaking\u00a0space`;
  for (const input of [
    `\`\`\`mdx\n${example}\n\`\`\``,
    `\`\`\`\`mdx\n\`\`\`\n${example}\n\`\`\`\n\`\`\`\`\n`,
    `- ~~~mdx\n${example}\n  ~~~`,
    `~~~mdx\n\`\`\`\n${example}\n~~~\n`,
    `\`\`\`mdx\n${example}`,
    `> ~~~mdx\n${example
      .split('\n')
      .map((line) => '> ' + line)
      .join('\n')}\n> ~~~`,
  ]) {
    assert.equal(normalizeTranslatedMdx(input), input);
    assert.equal(normalizeTranslatedMdxAfterAutofix(input), input);
  }
});

test('repairs prose after a closed fence without changing the example', () => {
  const fenced = `~~~mdx\n${broken}~~~`;
  assert.equal(
    normalizeTranslatedMdx(`${fenced}\n\n${broken}`),
    `${fenced}\n\n${normalizeTranslatedMdx(broken)}`
  );
});

test('retains earlier details and misplaced-link repairs across code blocks', () => {
  const input =
    '<details>\n<summary>\nTitle\n</summary>\n\n````mdx\n```\n</summary>\n```\n````\n\n[webhook](Grant.LimitExceeded) (/events)\n</summary>\n';
  const expected = input
    .replace('[webhook](Grant.LimitExceeded) (/events)', '`Grant.LimitExceeded` [webhook](/events)')
    .replace(/<\/summary>\n$/, '</details>\n');
  assert.equal(normalizeTranslatedMdx(input), expected);
  assert.equal(normalizeTranslatedMdxAfterAutofix(input), expected);
});

test('rejects unknown syntax errors before a translation can be saved', async () => {
  await assert.rejects(
    prepareTranslatedMdx('<CloudLink>\n\n</Other>\n', filePath),
    /Invalid translated MDX/
  );
});

test('rejects unrepairable YAML front matter before a translation can be saved', async () => {
  await assert.rejects(
    prepareTranslatedMdx('---\nslug: /foo: bar\n---\n\nHello.\n', filePath),
    /Invalid translated MDX front matter/
  );
});

test('rejects ignored paths instead of treating them as validated', async () => {
  await assert.rejects(
    prepareTranslatedMdx(broken, 'i18n/ja/generated-example.mdx'),
    /Invalid translated MDX/
  );
});

test('the repaired Japanese document remains lint-clean after autofix', async () => {
  const content = await fs.readFile(filePath, 'utf8');
  assert.equal(await prepareTranslatedMdx(content, filePath), content);
});
