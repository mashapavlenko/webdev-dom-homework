export function renderLogin(container) {
    container.innerHTML = `
        <div class="login-form">
            <h2>Вход</h2>
            <input
                class="login-input"
                type="text"
                placeholder="Логин"
            />
            <input
                class="password-input"
                type="password"
                placeholder="Пароль"
            />
            <button class="login-button">Войти</button>
        
            <a href="#" class="registration-link">
                Нет аккаунта? Зарегистрироваться
            </a>
        </div>
    `
}