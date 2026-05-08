function calcular(){
    let m2 = parseFloat(document.getElementById("m2").value);
    const costM2 = 40; 
    const result = m2 * costM2;

    document.getElementById("result").textContent ="Total a pagar: " + result + " Pesos";
}