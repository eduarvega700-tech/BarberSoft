// ==========================
// MOSTRAR / OCULTAR CONTRASEÑA
// ==========================

const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        toggle.textContent = "🙈";

    } else {

        password.type = "password";
        toggle.textContent = "👁";

    }

});


// ==========================
// LOGIN (SIMULADO)
// ==========================

const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    window.location.href = "dashboard.html";

});