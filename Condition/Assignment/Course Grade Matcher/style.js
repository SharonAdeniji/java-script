// Medicine: 280 and above
// Engineering: 250 and above
// Sciences: 220 and above
// Arts: 200 and above

const department= () => {
    if (score > 200){
        showStatus.innerHTML = "Congratulations! You are eligible to study Arts."
    } else{
        "You are not eligible to study Arts."
    }
}
//   const department = () => {
//     if (score < 200) {
//       showStatus.innerHTML = "You are not eligible to study here (minimum score is 200).";
//     } 
//     else if (choice === "medicine") {
//       if (score >= 280) {
//         showStatus.innerHTML = "Congratulations! You are eligible to study Medicine.";
//       } else {
//         showStatus.innerHTML = "You are not eligible for Medicine.";
//       }
//     } 
//     else if (choice === "engineering") {
//       if (score >= 250) {
//         showStatus.innerHTML = "Congratulations! You are eligible to study Engineering.";
//       } else {
//         showStatus.innerHTML = "You are not eligible for Engineering.";
//       }
//     } 
//     else if (choice === "sciences") {
//       if (score >= 220) {
//         showStatus.innerHTML = "Congratulations! You are eligible to study Sciences.";
//       } else {
//         showStatus.innerHTML = "You are not eligible for Sciences.";
//       }
//     } 
//     else if (choice === "arts") {
//       if (score >= 200) {
//         showStatus.innerHTML = "Congratulations! You are eligible to study Arts.";
//       } else {
//         showStatus.innerHTML = "You are not eligible for Arts.";
//       }
//     } 
//     else {
//       showStatus.innerHTML = "Invalid course choice. Please enter Medicine, Engineering, Sciences, or Arts.";
//     }
//   };

