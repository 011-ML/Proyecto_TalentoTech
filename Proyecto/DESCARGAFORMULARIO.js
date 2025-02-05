document.getElementById("enviar").addEventListener('click', () => {
    const nombres = document.getElementById("nombres").value;
    const apellidos = document.getElementById("apellidos").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (!nombres || !apellidos || !email || !message) {
        alert("Por Favor, completa todos los campos.");
        return;
    }
    
    const encabezados = "Nombres,Apellidos,Correo Electrónico,Mensaje\n";
    const datos = `${nombres},${apellidos},${email},${message}\n`;
    const contenidoCSV = encabezados + datos;

    const blob = new Blob([contenidoCSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "datos.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

});