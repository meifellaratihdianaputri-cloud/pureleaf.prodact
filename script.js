function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user && pass) {
        window.location.href = "main.html";
    } else {
        alert("Username dan password wajib diisi.");
    }
}

function changeImage(event) {
    const img = document.getElementById("productImg");
    img.src = URL.createObjectURL(event.target.files[0]);
}
