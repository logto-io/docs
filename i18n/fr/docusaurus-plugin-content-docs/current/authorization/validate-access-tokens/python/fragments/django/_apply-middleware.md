```py title="api/views.py"
from django.http import JsonResponse
from auth_middleware import require_access_token

@require_access_token
def protected_view(request):
    # Accéder aux informations d’authentification depuis request.auth
    return JsonResponse({"auth": request.auth.to_dict()})
```

```py title="api/urls.py"
from django.urls import path
from . import views

urlpatterns = [
    path('protected/', views.protected_view, name='protected'),
]
```
