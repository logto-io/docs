```ts
import { UserScope } from '@logto/capacitor';

const config = {
  // ...其他選項
  scopes: [UserScope.Email, UserScope.Phone], // 加入你需要的權限範圍 (scopes)
};
```
