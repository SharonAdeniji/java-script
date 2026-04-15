const gradingSystem = () => {
    const grade = parseFloat(document.getElementById("grade").value);
    const showStatus = document.getElementById("showStatus");

    if (isNaN(grade)) {
        showStatus.innerHTML = "Input your grade";
    } 
    else if (grade < 0) {
        showStatus.innerHTML = "Invalid grade";
    } 
    else if (grade >= 0 && grade <= 0.9) {
        showStatus.innerHTML = "You do not get a certificate";
    } 
    else if (grade >= 1.0 && grade <= 2.24) {
        showStatus.innerHTML = "Third Class";
    } 
    else if (grade >= 2.5 && grade <= 3.49) {
        showStatus.innerHTML = "Second Class Lower";
    } 
    else if (grade >= 3.5 && grade <= 4.49) {
        showStatus.innerHTML = "Second Class Upper";
    } 
    else if (grade >= 4.5 && grade <= 5.0) {
        showStatus.innerHTML = "First Class";
    } 
    else if (grade > 5.0) {
        showStatus.innerHTML = "Invalid grade";
    } 
    else {
        showStatus.innerHTML = "Invalid input range";
    }
};







