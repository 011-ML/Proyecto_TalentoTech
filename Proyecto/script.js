document.getElementById(`energyForm`).addEventListener(`submit`, function (e) {
    e.preventDefault();
    const valor = parseFloat(document.getElementById('consumo').value);
    const valor2 = valor / 1000000 * 12;
    const consumo = (valor2 * 100) / 58.19;
    document.getElementById("resultado").innerText = "Su porcentaje de energía renovable en el consumo eléctrico total de su hogar es de: " + consumo + "%";
});

document.addEventListener('DOMContentLoaded', function () {


    // Datos de producción de energía renovable en Colombia (2022)
    const colombiaData2022 = {
        solar: 616.3903730425842,
        hydro: 4263.7108401630685,
        wind: 1058.5916083834761,
        biofuel: 648.7060658622842,
        geothermal: 419.6332205003383
    };

    // Datos para las gráficas
    const labels = ['Solar', 'Hidroeléctrica', 'Eólica', 'Biocombustibles', 'Geotérmica'];
    const renewableData = [
        colombiaData2022.solar,
        colombiaData2022.hydro,
        colombiaData2022.wind,
        colombiaData2022.biofuel,
        colombiaData2022.geothermal
    ];

    // Gráfico de barras
    const barCtx = document.getElementById('barChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Producción (TWh)',
                data: renewableData,
                backgroundColor: ['#f9e79f', '#2471a3', '#aed6f1', '#4bc0c0', '#FF0033']
            }]
        },
        options: {
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Producción de Energías Renovables por Fuente en Colombia (2022)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Producción (TWh)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Tipos de Energía'
                    }
                }
            }
        }
    });

    // Gráfico de área
    const areaCtx = document.getElementById('areaChart').getContext('2d');
    new Chart(areaCtx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Producción de Energía (TWh)',
                data: renewableData,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Producción de Energías Renovables en Colombia (2022)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Producción (TWh)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Tipos de Energía'
                    }
                }
            }
        }
    });

    // Gráfico de líneas
const lineCtx = document.getElementById('lineChart').getContext('2d');
new Chart(lineCtx, {
    type: 'line',
    data: {
        labels, // Asegúrate de que 'labels' esté definido en tu código
        datasets: [{
            label: 'Producción de Energía (TWh)',
            data: renewableData, // Asegúrate de que 'renewableData' esté definido en tu código
            backgroundColor: 'rgba(75, 192, 192, 0.2)', // Color de fondo (opcional)
            borderColor: 'rgba(75, 192, 192, 1)', // Color de la línea
            borderWidth: 2, // Ancho de la línea
            fill: false, // No llenar el área debajo de la línea
            tension: 0 // Establecer tensión a 0 para líneas rectas
        }]
    },
    options: {
        plugins: {
            legend: {
                position: 'top'
            },
            title: {
                display: true,
                text: 'Producción de Energías Renovables en Colombia (2022)'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Producción (TWh)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Tipos de Energía'
                }
            }
        }
    }
});
});
