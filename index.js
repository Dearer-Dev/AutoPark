const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (email === "" || senha === "") {

        alert("Preencha todos os campos!");
        return;

    }

    window.location.href = "./pages/vagas.html";

});