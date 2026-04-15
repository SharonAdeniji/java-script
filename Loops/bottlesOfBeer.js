for (let i = 99; i > 0; i--) {
    show.innerHTML += `<p> ${i}  bottles of beer on the wall, ${i}  bottles of beer. <br> Take one down and pass it around, ${i - 1} bottles of beer on the wall.</p>`
    if (i - 1 == 1) {
        show.innerHTML += ` <p> 1 bottle of beer on the wall, 1 bottle of beer.<br> Take one down and pass it around, No more bottles of beer on the wall. </p>`
    }
    else if (i - 1 == 0) {
        show.innerHTML += ` <p style="color: red;"> No more bottles of beer on the wall, no more bottles of beer. <br> Go to the store and buy some more, 99 bottles of beer on the wall.</p>`
    }
}