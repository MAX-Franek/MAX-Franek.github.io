
function setCookie(nombre, valor, dias) {
    const d = new Date();
    d.setTime(d.getTime() + (dias*24*60*60*1000));
    document.cookie = `${nombre}=${valor};expires=${d.toUTCString()};path=/`;
}

function getCookie(nombre) {
    const name = nombre + "=";
    const ca = document.cookie.split(';');
    for(let i=0; i<ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
    }
    return "";
}

window.onload = function() {
    const temaOscuro = getCookie("temaOscuro");
    const notificaciones = getCookie("notificaciones");
    const guardarSesion = getCookie("guardarSesion");

    if (temaOscuro || notificaciones || guardarSesion) {
        document.getElementById("mensaje").innerText = 
            `Tus preferencias: 
            Tema oscuro: ${temaOscuro === "true" ? "Sí" : "No"}, 
            Notificaciones: ${notificaciones === "true" ? "Sí" : "No"}, 
            Guardar sesión: ${guardarSesion === "true" ? "Sí" : "No"}`;
        document.getElementById("preferencesForm").style.display = "none";
    } else {
        document.getElementById("preferencesForm").onsubmit = function(e) {
            e.preventDefault();
            setCookie("temaOscuro", document.getElementById("temaOscuro").checked, 365);
            setCookie("notificaciones", document.getElementById("notificaciones").checked, 365);
            setCookie("guardarSesion", document.getElementById("guardarSesion").checked, 365);
            location.reload();
        };
    }
}