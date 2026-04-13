# Meu Projeto

Sistema web profissional construído com **Django 6** e **Tailwind CSS**, com autenticação completa, sidebar colapsável e arquitetura escalável para múltiplos módulos.

---

## Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| Python | 3.12+ | Linguagem principal |
| Django | 6.0 | Framework web |
| Tailwind CSS | CDN Play | Estilização |
| Alpine.js | 3.14 | Interatividade (sidebar, dropdowns) |
| SQLite | — | Banco de dados (desenvolvimento) |
| python-dotenv | — | Variáveis de ambiente |

---

## Funcionalidades

- **Autenticação completa**: login, logout e recuperação de senha por e-mail
- **Rotas protegidas**: todas as páginas exigem login (`@login_required`)
- **Sidebar colapsável**: expande/recolhe com animação suave, estado salvo no `localStorage`
- **Layout responsivo**: adaptado para desktop e mobile (Tailwind CSS)
- **Mensagens dinâmicas**: alertas com auto-dismiss após 5 segundos
- **Temas**: barra lateral escura (`slate-900`) + conteúdo claro (`gray-50`)
- **Variáveis de ambiente**: configuração segura via `.env`
- **Pronto para produção**: `collectstatic`, configurações de segurança HTTPS

---

## Estrutura do Projeto

```
meu_projeto/
├── .env                        # Variáveis de ambiente (NÃO commitar)
├── .env.example                # Exemplo de variáveis
├── .gitignore
├── manage.py
├── requirements.txt
├── README.md
│
├── meu_projeto/                # Configurações do projeto
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
│
├── accounts/                   # App de autenticação
│   ├── forms.py                # LoginForm
│   ├── views.py                # login_view, logout_view
│   ├── urls.py                 # Rotas com namespace 'accounts'
│   └── static/accounts/
│       ├── css/accounts.css
│       └── js/accounts.js
│
├── pagina_inicial/             # App da tela principal
│   ├── views.py                # index (protegido)
│   ├── forms.py
│   ├── urls.py                 # Rotas com namespace 'pagina_inicial'
│   └── static/pagina_inicial/
│       ├── css/pagina_inicial.css
│       └── js/sidebar.js
│
├── templates/                  # Templates globais
│   ├── base.html               # Base comum (head, scripts)
│   ├── base_dashboard.html     # Layout com sidebar + header
│   ├── accounts/
│   │   ├── login.html
│   │   ├── password_reset.html
│   │   ├── password_reset_done.html
│   │   ├── password_reset_confirm.html
│   │   └── password_reset_complete.html
│   └── pagina_inicial/
│       └── index.html
│
├── static/                     # Estáticos globais
│   ├── css/global.css
│   └── js/global.js
│
└── staticfiles/                # Gerado por collectstatic (não commitar)
```

---

## Instalação e Configuração

### 1. Pré-requisitos

- Python 3.12+
- pip

### 2. Clone o repositório

```bash
git clone <url-do-repositorio>
cd meu_projeto
```

### 3. Crie e ative o ambiente virtual

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/macOS
python3 -m venv venv
source venv/bin/activate
```

### 4. Instale as dependências

```bash
pip install -r requirements.txt
```

### 5. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
SECRET_KEY=sua-chave-secreta-aqui
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
EMAIL_HOST_USER=seu@email.com
EMAIL_HOST_PASSWORD=sua_senha_de_app
```

> **Gere uma SECRET_KEY segura:**
> ```bash
> python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
> ```

### 6. Execute as migrações

```bash
python manage.py makemigrations
python manage.py migrate
```

### 7. Crie um superusuário

```bash
python manage.py createsuperuser
```

### 8. Inicie o servidor

```bash
python manage.py runserver
```

Acesse: [http://127.0.0.1:8000](http://127.0.0.1:8000)

---

## Rotas Disponíveis

| URL | Nome | Descrição |
|---|---|---|
| `/` | `pagina_inicial:index` | Dashboard principal (protegido) |
| `/accounts/login/` | `accounts:login` | Tela de login |
| `/accounts/logout/` | `accounts:logout` | Logout |
| `/accounts/password-reset/` | `accounts:password_reset` | Solicitar recuperação de senha |
| `/accounts/password-reset/done/` | `accounts:password_reset_done` | Confirmação de e-mail enviado |
| `/accounts/password-reset/<uid>/<token>/` | `accounts:password_reset_confirm` | Definir nova senha |
| `/accounts/password-reset/complete/` | `accounts:password_reset_complete` | Senha redefinida |
| `/admin/` | — | Painel de administração Django |

---

## Criando Novos Módulos

Para adicionar um módulo ao sidebar, siga este padrão:

### 1. Crie o app

```bash
python manage.py startapp nome_modulo
```

### 2. Registre no `settings.py`

```python
INSTALLED_APPS = [
    ...
    'nome_modulo.apps.NomeModuloConfig',
]
```

### 3. Crie `urls.py` no app com namespace

```python
app_name = 'nome_modulo'
urlpatterns = [...]
```

### 4. Inclua no `meu_projeto/urls.py`

```python
path('modulo/', include('nome_modulo.urls', namespace='nome_modulo')),
```

### 5. Adicione o link no sidebar (`base_dashboard.html`)

Dentro do bloco `{% block sidebar_nav %}` nos seus templates, adicione:

```html
<a href="{% url 'nome_modulo:index' %}" class="sidebar-link flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all duration-200">
    <!-- Ícone SVG aqui -->
    <span x-show="open" class="whitespace-nowrap">Nome do Módulo</span>
</a>
```

---

## Configuração de E-mail

### Desenvolvimento (padrão)
Os e-mails são impressos no terminal:
```env
EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
```

### Produção (Gmail)
```env
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=seu@gmail.com
EMAIL_HOST_PASSWORD=sua_senha_de_app_google
DEFAULT_FROM_EMAIL=noreply@seu-dominio.com
```

> Use uma **Senha de App** do Google, não sua senha normal.

---

## Deploy em Produção

### 1. Configure as variáveis de ambiente

```env
DEBUG=False
SECRET_KEY=chave-muito-segura-e-longa
ALLOWED_HOSTS=seu-dominio.com,www.seu-dominio.com
```

### 2. Colete os estáticos

```bash
python manage.py collectstatic
```

Os arquivos serão gerados em `staticfiles/`.

### 3. Configure um servidor web (Nginx + Gunicorn)

```bash
pip install gunicorn
gunicorn meu_projeto.wsgi:application --bind 0.0.0.0:8000
```

### 4. Banco de dados PostgreSQL (recomendado)

```bash
pip install psycopg2-binary
```

```env
DATABASE_URL=postgres://usuario:senha@localhost:5432/meu_projeto
```

---

## Comandos Úteis

```bash
# Rodar servidor de desenvolvimento
python manage.py runserver

# Criar migrações
python manage.py makemigrations

# Aplicar migrações
python manage.py migrate

# Criar superusuário
python manage.py createsuperuser

# Coletar estáticos (produção)
python manage.py collectstatic

# Shell Django
python manage.py shell

# Verificar configuração
python manage.py check

# Instalar dependências
pip install -r requirements.txt

# Atualizar requirements
pip freeze > requirements.txt
```

---

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo `LICENSE` para mais detalhes.

---

Desenvolvido com Django + Tailwind CSS.
