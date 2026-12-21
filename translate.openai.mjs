import { HttpsProxyAgent } from 'https-proxy-agent';
import { OpenAI } from 'openai';
import picocolors from 'picocolors';

import { restoreDocumentId } from './translate.normalize.mjs';
import { sampleInput, sampleTranslations } from './translate.samples.mjs';
import { asIsTerms, patterns, terms } from './translate.terms.mjs';

const getModel = () => process.env.OPENAI_MODEL_NAME || 'gpt-6-luna';

/** @type {typeof console.log} */
export const log = (...args) => {
  console.log(picocolors.dim(new Date().toLocaleTimeString()), ...args);
};

/**
 * Instructions for the translator.
 *
 * @param locale {string} The target locale.
 * @param asIsTerms {string[]} The terms that should not be translated.
 * @param terms {Record<string, string>} The terms with their fixed translations.
 * @param patterns {Record<string, string>} The patterns with their fixed translations.
 * @returns {string[]} The instructions.
 */
const buildInstructions = (locale, asIsTerms, terms, patterns) => {
  const [term1, term2] = Object.entries(terms);
  const [pattern1, pattern2] = Object.entries(patterns);
  const matchPattern = /{[^}]+}/g;

  if (!term1 || !term2 || !pattern1 || !pattern2) {
    throw new Error('At least 2 terms and 2 patterns are required');
  }

  const isCJK = ['zh', 'ja', 'ko'].includes(locale);

  return [
    'Keep frontmatter keys unchanged. Translate values, except for the `id`, `slug`, and `tutorial_name` values.',
    'Do not translate JSON keys, inline code, component names, keys, URLs, or file paths.',
    `Do not translate the following terms, including their plural forms: ${asIsTerms.join(', ')}.`,
    `For all the keys in the following JSON object (case-insensitive matching), use the values as translations and append the untranslated content in parentheses. For example, if the JSON object is \`{ "${term1[0]}": "${term1[1]}", "${term2[0]}": "${term2[1]}" }\`, then translate "${term1[0]}" to "${term1[1]} (${term1[0]})" and "${term2[0]}" to "${term2[1]} (${term2[0]})". The JSON object is \`${JSON.stringify(terms)}\`.`,
    `For all the patterns in the keys of the following JSON object (case-insensitive matching), use the values as translations. For example, if the JSON object is \`{ "${pattern1[0]}": "${pattern1[1]}", "${pattern2[0]}": "${pattern2[1]}" }\`, then translate "${pattern1[0].replaceAll(matchPattern, 'Logto')}" to "${pattern1[1].replaceAll(matchPattern, 'Logto')}" and "${pattern2[0].replaceAll(matchPattern, 'Logto')}" to "${pattern2[1].replaceAll(matchPattern, 'Logto')}". The JSON object is \`${JSON.stringify(patterns)}\`.`,
    'Ensure all "import" statements are copied and kept as-is. E.g. `import { Button } from "@site/components"`.',
    'For mermaid diagrams, translate only the text within the diagram, keeping the diagram type and structure unchanged.',
    locale.startsWith('ja') &&
      'Avoid direct translating "you" or "your" to "あなた" or "あなたの" when translating into Japanese. E.g. "Add authentication to your {framework} application" should be translated to "アプリケーションへ認証機能の追加".',
    locale.startsWith('zh') && 'Prefer "你" over "您" when translating into Chinese.',
    locale === 'zh-TW' &&
      'Use Taiwan wording, not Mainland China wording written in Traditional characters. E.g. use 使用者 instead of 用戶 for "user" (用戶端 for "client" is fine), 建立 instead of 創建, 預設 instead of 默認, 設定 instead of 設置, 取得 instead of 獲取, 支援 instead of 支持 (for "support" / "supported"), 文件 instead of 文檔 for "documentation" (use 檔案 for "file"), 資訊 or 訊息 instead of 信息, 資料 instead of 數據, 登入 instead of 登錄, 伺服器 instead of 服務器, 網路 instead of 網絡, 軟體 instead of 軟件, 影片 instead of 視頻, and 外掛 instead of 插件.',
    isCJK &&
      'Ensure there is a space between CJK characters and non-CJK characters in the translated content.',
    'Add spaces around `/` only in prose, never inside URLs, file paths, code, or JSX tags.',
    isCJK &&
      'Include spaces around links and email addresses in the translated content, e.g., `访问 [Logto](https://logto.io) 网站`.',
    "Respond with only the translated content, don't wrap it in any other text or code blocks.",
    'Irregular whitespaces are not allowed in the translated content. E.g. `\u00A0`.',
    'Preserve MDX block and inline structure in every locale. Keep an inline custom component, its text, and its closing tag on the same line when followed by prose. Never put trailing prose after the closing tag of a multiline block component.',
    'Do not translate programming language code identifiers in fenced code blocks. E.g. ```go title="_init.go"\nfunc (e *AuthorizationError) Error() string { return e.Message }```. Only translate comments and output messages.',
  ].filter(Boolean);
};

export class OpenAiTranslate {
  httpProxy = process.env.HTTP_PROXY;
  openai = new OpenAI({
    httpAgent: this.httpProxy ? new HttpsProxyAgent(this.httpProxy) : undefined,
  });

  /** @type {string} */
  instructions;

  /** @param locale {string} */
  constructor(locale) {
    if (this.httpProxy) {
      log(`Using HTTP proxy: ${this.httpProxy}`);
    }

    if (!terms[locale]) {
      throw new Error(`No terms translation found for locale "${locale}"`);
    }

    if (!patterns[locale]) {
      throw new Error(`No patterns translation found for locale "${locale}"`);
    }

    this.instructions = buildInstructions(locale, asIsTerms, terms[locale], patterns[locale])
      .map((instruction, index) => `${index + 1}. ${instruction}`)
      .join('\n');

    log(`Instructions for locale "${locale}":\n${this.instructions}`);
  }

  /**
   * @param {string} content The content to translate.
   * @param {string} target The target locale.
   * @param {import('listr2').ListrTaskWrapper} task The task wrapper to update the task status.
   * @returns {Promise<string>} Translated content.
   */
  async translate(content, target, task) {
    if (!sampleTranslations[target]) {
      log(
        picocolors.yellow(
          `No sample translation found for locale "${target}", the translation quality may vary.`
        )
      );
    }

    const stream = await this.openai.chat.completions.create({
      model: getModel(),
      messages: [
        {
          role: 'system',
          content: [
            `You are a assistant translator and will receive MDX content. Translate it to locale "${target}". Detailed instructions are as follows:`,
          ]
            .concat(this.instructions)
            .join('\n'),
        },
        ...(sampleTranslations[target]
          ? [
              {
                role: 'user',
                content: sampleInput,
              },
              {
                role: 'assistant',
                content: sampleTranslations[target],
              },
              {
                role: 'system',
                content:
                  'Continue translating the content, be consistent with the previous translation.',
              },
            ]
          : []),
        {
          role: 'user',
          content,
        },
      ],
      stream: true,
    });

    /* eslint-disable @silverhand/fp/no-let, @silverhand/fp/no-mutation */
    if (task) {
      task.output = 'Waiting for response...';
    } else {
      log('Waiting for response...');
    }

    // Extract the translated content from the stream.
    let count = 0;
    let result = '';
    let lastUpdated = Date.now();
    for await (const chunk of stream) {
      const choice0 = chunk.choices[0];
      result += choice0?.delta.content ?? '';
      count++;

      if (Date.now() - lastUpdated > 1000) {
        if (task) {
          task.output = `Receiving response (${count} chunks)`;
        } else {
          log(`Receiving response (${count} chunks)`);
        }

        lastUpdated = Date.now();
      }

      if (choice0?.finish_reason && choice0.finish_reason !== 'stop') {
        throw new Error(
          `Invalid response from OpenAI, expected \`stop\` but got \`${choice0.finish_reason}\``
        );
      }
    }
    /* eslint-enable @silverhand/fp/no-let, @silverhand/fp/no-mutation */

    return restoreDocumentId(content, result);
  }
}
