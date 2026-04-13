/**
 * accounts.js — Scripts do app accounts
 */

document.addEventListener('DOMContentLoaded', function () {
    // Toggle para exibir/ocultar senha
    const toggleBtns = document.querySelectorAll('[data-toggle-password]');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const targetId = this.getAttribute('data-toggle-password');
            const input = document.getElementById(targetId);
            if (input) {
                input.type = input.type === 'password' ? 'text' : 'password';
            }
        });
    });
});
