```py title="main.py"
from fastapi import FastAPI, Depends
from auth_middleware import verify_access_token, AuthInfo

app = FastAPI()

@app.get("/api/protected")
async def protected_endpoint(auth: AuthInfo = Depends(verify_access_token)):
    # Accede directamente a la información de autenticación desde el parámetro auth
    return {"auth": auth.to_dict()}
```
