function mostrarSeccion(seccionId) {
    var secciones = document.getElementsByClassName("mini-seccion");
    for (var i = 0; i < secciones.length; i++) {
        secciones[i].style.display = "none";
    }
    document.getElementById(seccionId).style.display = "block";
}

function cerrarSeccion(seccionId) {
    document.getElementById(seccionId).style.display = "none";
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { mostrarSeccion, cerrarSeccion };
}
