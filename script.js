function registrarUsuario(e) {
    e.preventDefault();

    const usuario = {
        nombre: document.getElementById("nombre").value,
        email: document.getElementById("email").value,
        celular: document.getElementById("celular").value,
        password: document.getElementById("password").value
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));
    alert("Registro exitoso. Ahora inicia sesión.");
}

function login(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        alert("No hay usuario registrado");
        return;
    }

    if (email === usuario.email && password === usuario.password) {
        window.location.href = "planes.html";
    } else {
        alert("Correo o contraseña incorrectos");
    }
}
