// for (startingValue , condition , steps(increase/decrease)) 
// for(let i=1; i <=5 ; i++){
//     console.log(i);
// }
// for(let i=10; i<=50 ; i++){
//     console.log(i)
// }
// for (let s=100; s>=0; s--){
//     console.log(s)
// }
// for(let r=1; r>=-10; r--){
//     console.log(r)
// }

for(let i = 1; i<=100 ; (i++)){
    if(i%2 == 0){
        console.log(`${i} is an even number`)
        show.innerHTML += (`<p style="color: green;">${i}  is an even number</p>`);

    }else{
        console.log(`${i} is an odd number`);
        show.innerHTML += (`<p style="color: red;">${i} is an odd number<p/>`)
    }
}