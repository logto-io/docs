```ts
import { UserScope } from '@logto/capacitor';

const config = {
  // ...weitere Optionen
  scopes: [UserScope.Email, UserScope.Phone], // Füge die benötigten Berechtigungen hinzu
};
```
