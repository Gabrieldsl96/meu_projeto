from django.contrib.auth.decorators import login_required
from django.shortcuts import render


@login_required
def index(request):
    context = {
        "titulo": "Dashboard",
    }
    return render(request, "pagina_inicial/index.html", context)
