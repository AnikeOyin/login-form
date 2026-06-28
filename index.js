let email = "oyinkansolaanike53@gmail.com"
let password = 'serah001'

let emailinput = document.getElementById("email")
let passwordinput = document.getElementById("password")


let loginForm = document.getElementById("loginForm")
let message = document.getElementById("message")

loginForm.addEventListener("submit", function(event) {
    event.preventDefault()

    if (emailinput.value == email && passwordinput.value == password) {
        message.innerText = "Login successfully"
        message.style.color = "green"
    } else {
        message.innerText = "Login failed"
        message.style.color = "red"
    }

})