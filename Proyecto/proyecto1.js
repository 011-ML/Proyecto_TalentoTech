
// No me acuerdo
const abrirFormulario = document.getElementById('abrir-formulario');
const ventanaModal = document.getElementById('ventana-modal');
const cerrarVentana = document.querySelector('.close');

//Para que abra el modal
abrirFormulario.addEventListener('click', () => {
ventanaModal.style.display = 'block';
});

// Para cerrarlo
cerrarVentana.addEventListener('click', () => {
ventanaModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
if (e.target == ventanaModal) {
    ventanaModal.style.display = 'none';
}
});
document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("toggleInfo");
    const infoSection = document.getElementById("infoSection");

    toggleButton.addEventListener("click", function (event) {
        event.preventDefault(); 
        if (infoSection.style.display === "none" || infoSection.style.display === "") {
            infoSection.style.display = "block";
        } else {
            infoSection.style.display = "none";
        }
    });
});
