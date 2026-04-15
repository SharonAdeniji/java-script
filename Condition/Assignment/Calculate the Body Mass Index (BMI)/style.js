//     Underweight: Below 18.5
// Healthy Weight: 18.5–24.9
// Overweight: 25.0–29.9
// Obese: 30.0 or greater 

const checkBMI = () => {
    if(height.value == '' || weight.value == '') {
        alert('Fill in the empty space(S)')
    } else {
        console.log(height.value, weight.value);
        const formula = Number(weight.value)/(Number(height.value)**2)
        console.log(formula);
        if(formula < 18.5) {
            showStatus.innerHTML = "You are underweight, you need to eat more"
        } else if(formula >= 18.5 && formula <= 24.9) {
            showStatus.innerHTML = "You are healthy, keep it up"
        } else if(formula >= 25 && formula <= 29.9) {
            showStatus.innerHTML = "You are overweight, keep it down"
        } else if(formula >= 30) {
            showStatus.innerHTML = "You are obese, visit an hospital ASAP"
        }
    }
}