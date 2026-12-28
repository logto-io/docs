```py title="main.py"
from fastapi import FastAPI, Depends
from auth_middleware import verify_access_token, AuthInfo

app = FastAPI()

@app.get("/api/protected")
async def protected_endpoint(auth: AuthInfo = Depends(verify_access_token)):
    # Direkt über den auth-Parameter auf Authentifizierungsinformationen zugreifen
    return {"auth": auth.to_dict()}
```
