function conversion(){
    let mx = parseFloat(document.getElementById("mx").value);
    const dolar = 17.32;
    const result = mx / dolar;
    
    document.getElementById("result").textContent = "Adquiere: " + result.toFixed(2) + " Dolares";


};