import { register } from './api.js'

export function registrationListener(
    loginInput,
    nameInput,
    passwordInput,
    registrationButton,
    onRegistration,
) {
    registrationButton.addEventListener('click', function () {
        register(
            loginInput.value,
            nameInput.value,
            passwordInput.value,
        )
            .then((user) => {
                onRegistration(user)
            })
            .catch((error) => {
                alert(error.message)
            })
    })
}