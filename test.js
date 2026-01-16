let register = JSON.parse(localStorage.getItem("person")) || []


const button = document.getElementById("button")

if (button) {
    const formRegistration = document.getElementById("form-registration")
    const lastNameInput = document.getElementById("last-name")
    const firstNameInput = document.getElementById("first-name")
    const phoneNumInput = document.getElementById("phone-number")
    const emailInput = document.getElementById("email")
    const loginInput = document.getElementById("login")
    const passwordInput = document.getElementById("password")

    button.addEventListener("click", async (event) => {
        event.preventDefault()

        await new Promise(resolve => setTimeout(resolve, 100))

        const lastNameValue = lastNameInput.value.trim()
        const firstNameValue = firstNameInput.value.trim()
        const phoneNumValue = phoneNumInput.value.trim()
        const emailValue = emailInput.value.trim()
        const loginValue = loginInput.value.trim()
        const passwordValue = passwordInput.value.trim()

        let isValid = true

        if (!lastNameValue || !firstNameValue || !phoneNumValue || !emailValue || !loginValue || !passwordValue) {
            alert("Вы заполнили не все поля")
            isValid = false
        }

        if (passwordValue.length < 8) {
            alert("Пароль должен состоять минимум из 8 символов")
            isValid = false
        }

        if (isValid) {
            let people = {
                lastNameValue,
                firstNameValue,
                phoneNumValue,
                emailValue,
                loginValue,
                passwordValue
            }
            register.push(people)
            localStorage.setItem("person", JSON.stringify(register))

            alert("Вы успешно зарегестрированы!")

            console.log(register);
        }
        formRegistration.reset()
    })
}


const secondButton = document.getElementById("button-login")

if (secondButton) {
    const formLogin = document.getElementById("form-login")
    const secondLogin = document.getElementById("second-login")
    const secondPassword = document.getElementById("second-password")

    secondButton.addEventListener("click", async (event) => {
        event.preventDefault()


        const loginValue = secondLogin.value.trim()
        const passwordValue = secondPassword.value.trim()

        if (!loginValue || !passwordValue) {
            alert("Заполните пустое поле")
            return
        }

        const userValue = register.find((user) => user.loginValue === loginValue && user.passwordValue === passwordValue)

        console.log(userValue);

        if (!userValue) {
            alert("Неправильно введены данные, попробуйте снова")
            return
        }

        if (userValue) {
            alert("Добрый день," + " " + loginValue)
        }

        formLogin.reset()

        window.location.href = "application.html"
    })
}

const appButton = document.getElementById("button-app")

if (appButton) {
    const formApp = document.getElementById("form-app")
    const numberAuto = document.getElementById("num-auto")
    const textApp = document.getElementById("app-text")

    appButton.addEventListener("click", async (event) => {
        event.preventDefault()

        const numAvto = numberAuto.value.trim()
        const text = textApp.value.trim()

        if (!numAvto || !text) {
            alert("Заполните пустые поля")
            return
        }
        else {
            alert ("Ваше заявление успешно отправлено. Спасибо за вашу помощь!")
        }

        formApp.reset()
        window.location.href = "index.html"
    })
}

