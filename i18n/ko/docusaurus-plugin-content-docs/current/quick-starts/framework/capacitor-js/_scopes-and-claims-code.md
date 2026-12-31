```ts
import { UserScope } from '@logto/capacitor';

const config = {
  // ...기타 옵션
  scopes: [UserScope.Email, UserScope.Phone], // 필요한 스코프를 추가하세요
};
```
