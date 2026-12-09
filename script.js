import { comments } from './modules/comments.js'
import { renderComments } from './modules/render-comments.js'
import { addReplyListeners } from './modules/reply-comment.js'
import { addLikeListeners } from './modules/like-comment.js'
import { addCommentListener } from './modules/add-comment.js'
import { fetchComments } from './modules/api.js'
import { renderLogin } from './modules/render-login.js'
import { loginListener } from './modules/login.js'
import { renderRegistration } from './modules/render-registration.js'
import { registrationListener } from './modules/registration.js'

const nameEl = document.querySelector('.add-form-name')
const textEl = document.querySelector('.add-form-text')
const buttonEl = document.querySelector('.add-form-button')
const commentsEl = document.querySelector('.comments')
const loadingElement = document.querySelector('.comments-loading')
const loginLink = document.querySelector('.login-link')
const loginContainer = document.querySelector('.login-container')
const addFormContainer = document.querySelector('.add-form-container')
const user = JSON.parse(localStorage.getItem('user'))

if (user) {
    nameEl.value = user.name
    nameEl.readOnly = true
    loginLink.classList.add('hidden')
} else {
    addFormContainer.classList.add('hidden')
}

function updateComments() {
    renderComments(comments, commentsEl)
    addReplyListeners(comments, commentsEl, textEl)
    addLikeListeners(comments, commentsEl, updateComments)
}

fetchComments((newComments) => {
    comments.splice(0, comments.length, ...newComments)
    updateComments()
})
    .then(() => {
        loadingElement.classList.add('hidden')
    })
    .catch((error) => {
        console.log(error)
        loadingElement.textContent = 'Не удалось загрузить комментарии'
    })

addCommentListener(comments, nameEl, textEl, buttonEl, updateComments)

loginLink.addEventListener('click', function (event) {
    event.preventDefault()
    commentsEl.classList.add('hidden')
    addFormContainer.classList.add('hidden')
    loginLink.classList.add('hidden')
    loginContainer.classList.remove('hidden')
    renderLogin(loginContainer)

    const registrationLink = document.querySelector('.registration-link')

    registrationLink.addEventListener('click', function (event) {
        event.preventDefault()

        renderRegistration(loginContainer)

        const registrationLogin = document.querySelector('.registration-login')
        const registrationName = document.querySelector('.registration-name')
        const registrationPassword = document.querySelector(
            '.registration-password',
        )
        const registrationButton = document.querySelector(
            '.registration-button',
        )

        registrationListener(
            registrationLogin,
            registrationName,
            registrationPassword,
            registrationButton,
            (user) => {
                localStorage.setItem(
                    'user',
                    JSON.stringify({
                        token: user.token,
                        name: user.name,
                    }),
                )

                loginContainer.classList.add('hidden')
                commentsEl.classList.remove('hidden')
                addFormContainer.classList.remove('hidden')

                nameEl.value = user.name
                nameEl.readOnly = true
            },
        )
    })

    const loginInput = document.querySelector('.login-input')
    const passwordInput = document.querySelector('.password-input')
    const loginButton = document.querySelector('.login-button')

    loginListener(loginInput, passwordInput, loginButton, (user) => {
        localStorage.setItem(
            'user',
            JSON.stringify({
                token: user.token,
                name: user.name,
            }),
        )
        loginContainer.classList.add('hidden')
        commentsEl.classList.remove('hidden')
        addFormContainer.classList.remove('hidden')

        nameEl.value = user.name
        nameEl.readOnly = true
    })
})
