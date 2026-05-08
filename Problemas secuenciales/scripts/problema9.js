function calculo(){

    let time = parseFloat(document.getElementById("time").value);
    const result = time * 2.98;

    document.getElementById("result").textContent = "Total a pagar: " + result + " pesos";

};