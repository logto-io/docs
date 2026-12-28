```py title="main.py"
from fastapi import FastAPI, Depends
from auth_middleware import verify_access_token, AuthInfo

app = FastAPI()

@app.get("/api/protected")
async def protected_endpoint(auth: AuthInfo = Depends(verify_access_token)):
    # auth パラメーターから認証情報に直接アクセス
    return {"auth": auth.to_dict()}
```
