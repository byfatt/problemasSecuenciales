function cobro(){

    let parkingHours = parseFloat(document.getElementById("parkingHours").value);
    const hourlyRate = 20;
    const result = Math.ceil(parkingHours) * hourlyRate;

    document.getElementById("result").textContent = "Total a pagar: " + result + " Pesos";

};