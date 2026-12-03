import { login } from './api.js'
export function loginListener(loginInput, passwordInput, loginButton, onLogin) {
    loginButton.addEventListener('click', function () {
        if (
            loginInput.value.trim() === '' ||
            passwordInput.value.trim() === ''
        ) {
            alert('Введите логин и пароль')
            return
        }
        login(loginInput.value, passwordInput.value)
            .then((user) => {
                onLogin(user)
            })
            .catch((error) => {
                alert(error.message)
            })
    })
}
