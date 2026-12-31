```ts
import { UserScope } from '@logto/capacitor';

const config = {
  // ...その他のオプション
  scopes: [UserScope.Email, UserScope.Phone], // 必要なスコープ (Scopes) を追加
};
```
