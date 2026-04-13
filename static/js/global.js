/**
 * global.js — Scripts globais do Meu Projeto
 */

// Fecha mensagens de alerta automaticamente após 5 segundos
document.addEventListener('DOMContentLoaded', function () {
    const messages = document.getElementById('django-messages');
    if (messages) {
        setTimeout(() => {
            messages.style.transition = 'opacity 0.5s ease';
            messages.style.opacity = '0';
            setTimeout(() => messages.remove(), 500);
        }, 5000);
    }
});
