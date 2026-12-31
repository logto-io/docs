```tsx title="AccessToken.tsx"
import { useLogto } from '@logto/rn';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';

const AccessToken = () => {
  const { isAuthenticated, getAccessToken } = useLogto();
  const [accessToken, setAccessToken] = useState('');

  useEffect(() => {
    (async () => {
      if (isAuthenticated) {
        // highlight-start
        const token = await getAccessToken('https://shopping.your-app.com/api');
        // highlight-end
        setAccessToken(token);
      }
    })();
  }, [isAuthenticated, getAccessToken]);

  return <Text>{accessToken}</Text>;
};
```
