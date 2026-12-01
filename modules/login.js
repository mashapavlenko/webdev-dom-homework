import { login } from './api.js'
export function loginListener(loginInput, passwordInput, loginButton, onLogin){
    loginButton.addEventListener('click', function(){
        login(loginInput.value, passwordInput.value)
        .then((user) => {
            onLogin(user)
        })
        .catch((error) => {
            alert(error.message)
        })
    })
}