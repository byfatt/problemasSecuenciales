function calculo(){

    let m3 = parseFloat(document.getElementById("m3").value);
    const costm3 = 35;
    const result = m3 * costm3;
    
    document.getElementById("result").textContent = "Total a pagar: " + result + " pesos";


};