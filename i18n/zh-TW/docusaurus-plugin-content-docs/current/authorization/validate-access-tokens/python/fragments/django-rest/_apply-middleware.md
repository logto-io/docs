```py title="api/views.py"
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from auth_middleware import AccessTokenAuthentication

@api_view(['GET'])
@authentication_classes([AccessTokenAuthentication])
@permission_classes([IsAuthenticated])
def protected_view(request):
    # 從 request.user.auth 取得驗證資訊
    return Response({"auth": request.user.auth.to_dict()})
```

**或使用類別型檢視：**

```py title="api/views.py"
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from auth_middleware import AccessTokenAuthentication

class ProtectedView(APIView):
    authentication_classes = [AccessTokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # 從 request.user.auth 取得驗證資訊
        return Response({"auth": request.user.auth.to_dict()})
```

```py title="api/urls.py"
from django.urls import path
from . import views

urlpatterns = [
    path('protected/', views.protected_view, name='protected'),
    # 或用於類別型檢視：
    # path('protected/', views.ProtectedView.as_view(), name='protected'),
]
```
