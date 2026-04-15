// returns gets a discount true
// returns does not get a discount if false

const discountStatus = () => {
    if(numberOfItemsInTheCart.value == '') {
        alert('Fill in the empty space()')
    } else {
        console.log(numberOfItemsInTheCart.value);
        const formula = Number(numberOfItemsInTheCart.value)
        console.log(formula);
        if(formula %2 == 0) {
            showStatus.innerHTML = "Customer gets a discount"
        } else if(formula %2 == 1) {
            showStatus.innerHTML = "Customer does not get a discount"
        } 
    }
}