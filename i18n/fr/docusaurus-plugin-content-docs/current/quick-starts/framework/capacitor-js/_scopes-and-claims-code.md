```ts
import { UserScope } from '@logto/capacitor';

const config = {
  // ...autres options
  scopes: [UserScope.Email, UserScope.Phone], // Ajoutez les portées dont vous avez besoin
};
```
