const form_enum = {
    LOGIN: 0,
    REGISTRATION: 1
}

let form_state = form_enum.LOGIN;

const login_link = document.getElementById("login-link");
const register_link = document.getElementById("register-link");

const registration_form = document.getElementById("registration-form");
const login_form = document.getElementById("login-form");

console.log(login_link);
console.log(register_link);
console.log(registration_form);
console.log(login_form);

login_link.addEventListener("click", () => {
    console.log("Clicked login link");
    if (form_state == form_enum.REGISTRATION) {
        registration_form.style.display = "none";
        login_form.style.display = "block";
        form_state = form_enum.LOGIN;
    }
})

register_link.addEventListener("click", () => {
    console.log("Clicked register link");
    if (form_state == form_enum.LOGIN) {
        registration_form.style.display = "block";
        login_form.style.display = "none";
        form_state = form_enum.REGISTRATION;
    }
})