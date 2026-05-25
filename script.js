function calcularAhorro() {
    // Restricción: Obtener datos usando document.getElementById()
    let mesesInput = document.getElementById("meses").value;
    let meses = parseInt(mesesInput);

    // Validación básica por si el usuario deja el campo vacío
    if (isNaN(meses) || meses <= 0) {
        let areaResultado = document.getElementById("resultado");
        areaResultado.style.display = "block";
        areaResultado.innerHTML = "<strong>Por favor, ingresa un número de meses válido mayor a 0.</strong>";
        return;
    }

    // Algoritmo de Fibonacci sin vectores (variables simples)
    let a = 0;
    let b = 1;
    let c = 0;
    
    let totalAhorrado = 0;
    let tablaResultado = "<h4>Detalle de tu plan de ahorro:</h4><ul>";

    for (let i = 1; i <= meses; i++) {
        // En la serie de Fibonacci para el ahorro: 
        // Mes 1 = 1, Mes 2 = 1, Mes 3 = 2, Mes 4 = 3...
        let ahorroDelMes = b; 
        totalAhorrado += ahorroDelMes;

        tablaResultado += "<li>Mes " + i + ": Bs. " + ahorroDelMes + "</li>";

        // Avanzar en la secuencia de Fibonacci
        c = a + b;
        a = b;
        b = c;
    }

    tablaResultado += "</ul>";
    tablaResultado += "<p><strong>¡Al final de los " + meses + " meses habrás ahorrado un total de: Bs. " + totalAhorrado + "!</strong></p>";

    // Restricción: Mostrar el resultado en la página web usando getElementById
    let areaResultado = document.getElementById("resultado");
    areaResultado.style.display = "block"; // Hace visible la sección
    areaResultado.innerHTML = tablaResultado;
}