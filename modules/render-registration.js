export function renderRegistration(container) {
    container.innerHTML = `
        <div class="registration-form">
            <h2>Регистрация</h2>

            <input
                class="registration-login"
                type="text"
                placeholder="Придумайте логин"
            />

            <input
                class="registration-name"
                type="text"
                placeholder="Ваше имя"
            />

            <input
                class="registration-password"
                type="password"
                placeholder="Придумайте пароль"
            />

            <button class="registration-button">
                Зарегистрироваться
            </button>
        </div>
    `
}