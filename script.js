const conteiner = document.getElementById('conteiner');
const registerBin = document.getElementById('registro');
const loginBtn = document.getElementById('login');
const loginForm = document.querySelector('.sing-in form');
const registerForm = document.querySelector('.sing-up form');


registerBin.addEventListener('click', () => {
    conteiner.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    conteiner.classList.remove('active');
});

function validateEmail(email) {
    return email.includes('@') && email.includes('.');
}

// Login: só permite se email e senha coincidirem com o cadastrado
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const emailInput = this.querySelector('input[type="email"]');
    const passwordInput = this.querySelector('input[type="password"]');
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    if (!validateEmail(email)) {
        alert('Por favor, insira um email válido!');
        return;
    }
    if (password.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres!');
        return;
    }

    // Recupera dados cadastrados
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (userData && userData.email === email && userData.password === password) {
        window.location.href = 'paginainicio.html';     
    } else {
        alert('Email ou senha incorretos!');
    }
});

// Cadastro: salva email e senha no localStorage
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = registerForm.querySelector('input[type="text"]').value.trim();
    const email = registerForm.querySelector('input[type="email"]').value.trim();
    const password = registerForm.querySelector('input[type="password"]').value.trim();

    if (!name || !email || !password) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    if (!validateEmail(email)) {
        alert('Por favor, insira um email válido!');
        return;
    }
    if (password.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres!');
        return;
    }

    // Salva dados no localStorage
    localStorage.setItem('userData', JSON.stringify({ name, email, password }));
    alert('Conta criada com sucesso! Agora faça login.');
    conteiner.classList.remove('active');
});
