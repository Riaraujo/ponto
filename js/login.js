document.addEventListener('DOMContentLoaded', function() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.querySelector('.login-btn');

    // Funcionalidade de mostrar/esconder senha
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });

    // Funcionalidade de login
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // Remover mensagem de erro anterior se existir
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Validação básica
        if (!username || !password) {
            showError('Por favor, preencha todos os campos.');
            return;
        }
        
        // Simular processo de login
        showLoading(true);
        
        // Simular delay de autenticação
        setTimeout(() => {
            // Credenciais de exemplo (em um sistema real, isso seria validado no servidor)
            const validCredentials = [
                { username: 'admin', password: '123456', name: 'Administrador' },
                { username: 'funcionario1', password: 'senha123', name: 'João Silva' },
                { username: 'funcionario2', password: 'senha456', name: 'Maria Santos' },
                { username: '001', password: '123', name: 'Pedro Oliveira' },
                { username: '002', password: '456', name: 'Ana Costa' }
            ];
            
            const user = validCredentials.find(cred => 
                cred.username === username && cred.password === password
            );
            
            if (user) {
                // Salvar dados do usuário no localStorage
                localStorage.setItem('currentUser', JSON.stringify(user));
                localStorage.setItem('isLoggedIn', 'true');
                
                // Redirecionar para a página principal
                window.location.href = 'html/dashboard.html';
            } else {
                showLoading(false);
                showError('Usuário ou senha incorretos. Tente novamente.');
            }
        }, 1500);
    });

    function showLoading(isLoading) {
        if (isLoading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }

    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message show';
        errorDiv.textContent = message;
        
        const form = document.querySelector('.login-form');
        form.insertBefore(errorDiv, form.firstChild);
        
        // Remover a mensagem após 5 segundos
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }

    // Verificar se o usuário já está logado
    if (localStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'html/dashboard.html';
    }

    // Adicionar efeito de foco nos inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Adicionar efeito de ripple no botão
    loginBtn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// CSS para o efeito ripple
const style = document.createElement('style');
style.textContent = `
    .login-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

