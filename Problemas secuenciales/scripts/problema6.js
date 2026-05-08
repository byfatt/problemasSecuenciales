function calculo(){

    let cateto1 = parseFloat(document.getElementById("cateto1").value);
    let cateto2 = parseFloat(document.getElementById("cateto2").value);
    const result = Math.sqrt((cateto1 * cateto1) + (cateto2 * cateto2));
    
    document.getElementById("result").textContent = "Hipotenusa: " + result.toFixed(4) + " cm";

};