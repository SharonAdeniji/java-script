for(let i = 1; i<=50 ; (i++)){
     if(i%3 === 0 && i%5 === 0){
        console.log(`${i} Fizz Buzz`);
        show.innerHTML += (`<p style="color: red;">${i} Fizz Buzz<p/>`)
    }else if(i%5 == 0){
        console.log(`${i} Buzz`);
        show.innerHTML += (`<p style="color: green;">${i} Buzz<p/>`)
    }else if(i%3 == 0){
        console.log(`${i} Fizz`)
        show.innerHTML += (`<p style="color: blue;">${i} Fizz</p>`);

    }else{
        console.log(`${i} Neither Fizz nor Buzz`)
        show.innerHTML += (`<p> ${i} Neither Fizz nor Buzz</p>`)
        
    }
}