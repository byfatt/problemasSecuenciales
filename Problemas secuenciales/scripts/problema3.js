function calculo(){

    let birthday = parseFloat(document.getElementById("birthday").value);
    let thisYear = new Date().getFullYear();
    const result = thisYear - birthday;

    document.getElementById("result").textContent = "Edad: " + result + " años";

};