function calculo(){

    let distance = parseFloat(document.getElementById("distance").value);
    let speed = parseFloat(document.getElementById("speed").value);
    const result = distance / speed ;

    document.getElementById("result").textContent = "Tiempo de llegada: " + result + " horas";

};