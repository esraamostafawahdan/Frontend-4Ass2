var sectionHome = document.querySelector('.home')

var nameInput = document.querySelector('#inputName')
var passwordInput = document.querySelector('#inputPassword')
var emailInput = document.querySelector('#inputEmail')
var successMessage = document.querySelector('.successMessage')
var failMessage = document.querySelector('.failMessage')
var signUpBtn = document.querySelector('#btnSignUp')
var findMessage = document.querySelector('.findMessage')
var sectionSignup = document.querySelector('.signup')
var sectionLogin = document.querySelector('.loginSection')

var arr = [];
if (JSON.parse(localStorage.getItem('account')) != null) {
    arr = JSON.parse(localStorage.getItem('account'))

}

signUpBtn.addEventListener('click', function () {



    if (validation(nameInput) &&
        validation(passwordInput) &&
        validation(emailInput)) {
        var found = arr.find(function (user) {
            return user.email === emailInput.value || user.name === nameInput.value
        })
        if (found) {
            successMessage.classList.add('d-none')
            failMessage.classList.add('d-none')
            findMessage.classList.remove('d-none')
        }
        else {
            var obj = {
                name: nameInput.value,
                email: emailInput.value,
                passwordInput: passwordInput.value
            }
            arr.push(obj)
            localStorage.setItem("account", JSON.stringify(arr))


            successMessage.classList.remove('d-none')
            failMessage.classList.add('d-none')


            findMessage.classList.add('d-none')

            sectionSignup.classList.add('d-none')
            sectionLogin.classList.replace('d-none', 'd-flex')


            // console.log(arr);


        }

    }


    else {
        failMessage.classList.remove('d-none')
        successMessage.classList.add('d-none')
        findMessage.classList.add('d-none')
        //    console.log('fuck');


    }
})

function validation(ele) {
    var regex = {
        inputName: /^[\p{L} .'-]{2,128}$/u,
        inputEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        inputPassword: /.{1,}/

    }
    if (regex[ele.id].test(ele.value)) {

        // console.log('MATCh');
        return true


    }
    else {


        // console.log(' No MATCh');
        return false
    }
}
function clear() {
    passwordInput.value = null
    nameInput.value = null
    emailInput.value = null
}




var inputPasswordLogin = document.querySelector('#inputPasswordlogin')
var inputEmailLogin = document.querySelector('#inputEmaillogin')
var login = document.querySelector('.login')
var failMessageLogin = document.querySelector('.failMessageLogin')

login.addEventListener('click', function () {
    var found = arr.find(function (user) {
        localStorage.setItem('userLogin', JSON.stringify(user.name))
        return user.email === inputEmailLogin.value && user.passwordInput === inputPasswordLogin.value
    })
    if (found) {

        failMessageLogin.classList.add('d-none')

        successMessage.classList.remove('d-none')


        sectionSignup.classList.add('d-none')
        sectionLogin.classList.add('d-none')
        sectionHome.classList.remove('d-none')
        
        document.querySelector('#userName').innerHTML = `Hello ${localStorage.getItem('userLogin')}`


    }
    else {
        successMessage.classList.add('d-none')

        failMessageLogin.classList.remove('d-none')
    }
})





var btnLogout = document.querySelector('.logout')
btnLogout.addEventListener('click', function () {

    // arr.pop()
    // localStorage.setItem("account",JSON.stringify(arr))
    sectionSignup.classList.remove('d-none')
    sectionLogin.classList.replace('d-flex', 'd-none')
    sectionHome.classList.add('d-none')
})
var signupLink = document.querySelector('#linkSignup')

signupLink.addEventListener('click', function () {
    sectionLogin.classList.replace('d-flex', 'd-none')
    sectionHome.classList.add('d-none')
    sectionSignup.classList.remove('d-none')

})
var signinLink = document.querySelector('.linkSignin')

signinLink.addEventListener('click', function () {
    sectionLogin.classList.replace('d-none', 'd-flex')
    sectionHome.classList.add('d-none')
    sectionSignup.classList.add('d-none')

})







