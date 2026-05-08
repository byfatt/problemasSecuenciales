function calculo(){

    let km = parseFloat(document.getElementById("km").value);
    const costKm = 4;
    const result = km * costKm;

    document.getElementById("result").textContent = "Costo Total: " + result + " Pesos";

};