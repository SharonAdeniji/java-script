function multiplicationTable() {
    var p = firstInput.value
    var breakTable = ""
    var o = secondInput.value
    for (var i = 1; i <= p; i++) {
        breakTable += "<tr>"
        console.log(i + "times table")
        for (var j = 1; j <= o; j++) {
            // console.log(i*j)
            breakTable += `<td>${i} * ${j} = ${i * j} </td>`
        }
        breakTable += "</tr>"
        display.innerHTML = breakTable
    }
    if(p =="" || o==""){
        emptyBox.innerHTML = " Input your figures"
    } else{
        emptyBox.innerHTML=""
    }
}

function subtractionTable() {
    var p = firstInput.value
    var breakTable = ""
    var o = secondInput.value
    for (var i = 1; i <= p; i++) {
        breakTable += "<tr>"
        console.log(i + "times table")
        for (var j = 1; j <= o; j++) {
            // console.log(i*j)
            breakTable += `<td>${i} - ${j} = ${i - j} </td>`
        }
        breakTable += "</tr>"
        display.innerHTML = breakTable
    }
    if(p =="" || o==""){
        emptyBox.innerHTML = " Input your figures"
    } else{
        emptyBox.innerHTML=""
    }
}
function divisionTable() {
    var p = firstInput.value
    var breakTable = ""
    var o = secondInput.value
    for (var i = 1; i <= p; i++) {
        breakTable += "<tr>"
        console.log(i + "times table")
        for (var j = 1; j <= o; j++) {
            // console.log(i*j)
            breakTable += `<td>${i} / ${j} = ${(i / j).toFixed(2)} </td>`
        }
        breakTable += "</tr>"
        display.innerHTML = breakTable
    }
    if(p =="" || o==""){
        emptyBox.innerHTML = " Input your figures"
    } else{
        emptyBox.innerHTML=""
    }
}
function additionTable() {
    var p = firstInput.value
    var breakTable = ""
    var o = secondInput.value
    for (var i = 1; i <= p; i++) {
        breakTable += "<tr>"
        console.log(i + "times table")
        for (var j = 1; j <= o; j++) {
            breakTable += `<td>${i} + ${j} = ${i + j} </td>`
        }
        breakTable += "</tr>"
        display.innerHTML = breakTable
    }
    if(p =="" || o==""){
        emptyBox.innerHTML = " Input your figures"
    } else{
        emptyBox.innerHTML=""
    }
}