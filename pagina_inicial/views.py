from django.shortcuts import render
from django.contrib.auth.decorators import login_required


@login_required
def index(request):
    context = {
        'titulo': 'Dashboard',
    }
    return render(request, 'pagina_inicial/index.html', context)
