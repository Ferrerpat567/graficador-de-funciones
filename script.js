let chart; // referencia global al gráfico

function graficar() {
    const ftexto = document.getElementById("funcion").value;
    const xmin = parseFloat(document.getElementById("xmin").value);
    const xmax = parseFloat(document.getElementById("xmax").value);
    const paso = parseFloat(document.getElementById("paso").value);

    const xs = [];
    const ys = [];

    // generar puntos
    for (let x = xmin; x <= xmax; x += paso) {
        try {
            // evaluar función de usuario
            let y = eval(
                ftexto
                    .replace(/sin/g, "Math.sin")
                    .replace(/cos/g, "Math.cos")
                    .replace(/tan/g, "Math.tan")
                    .replace(/log/g, "Math.log")
                    .replace(/sqrt/g, "Math.sqrt")
                    .replace(/abs/g, "Math.abs")
            );

            xs.push(x);
            ys.push(y);
        } catch (error) {
            alert("Error al evaluar la función. Verifica la sintaxis.");
            return;
        }
    }

    // si ya existe un gráfico, destruirlo
    if (chart) chart.destroy();

    const ctx = document.getElementById("grafica").getContext("2d");

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: xs,
            datasets: [{
                label: "f(x)",
                data: ys,
                borderWidth: 2,
                borderColor: "blue",
                fill: false,
                pointRadius: 0
            }]
        },
        options: {
            responsive: false,
            scales: {
                x: {
                    title: { display: true, text: "Eje X" }
                },
                y: {
                    title: { display: true, text: "Eje Y" }
                }
            }
        }
    });
}
