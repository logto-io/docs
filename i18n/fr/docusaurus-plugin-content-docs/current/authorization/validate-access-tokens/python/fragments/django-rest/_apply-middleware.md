```py title="api/views.py"
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from auth_middleware import AccessTokenAuthentication

@api_view(['GET'])
@authentication_classes([AccessTokenAuthentication])
@permission_classes([IsAuthenticated])
def protected_view(request):
    # Accéder aux informations d’authentification depuis request.user.auth
    return Response({"auth": request.user.auth.to_dict()})
```

**Ou en utilisant des vues basées sur des classes :**

```py title="api/views.py"
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from auth_middleware import AccessTokenAuthentication

class ProtectedView(APIView):
    authentication_classes = [AccessTokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Accéder aux informations d’authentification depuis request.user.auth
        return Response({"auth": request.user.auth.to_dict()})
```

```py title="api/urls.py"
from django.urls import path
from . import views

urlpatterns = [
    path('protected/', views.protected_view, name='protected'),
    # Ou pour les vues basées sur des classes :
    # path('protected/', views.ProtectedView.as_view(), name='protected'),
]
```
