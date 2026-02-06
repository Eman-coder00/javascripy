var num = document.getElementById("num")
var  tab = document.getElementById("sel")


function contas(){
    num = Number(num.value)
    var cont = 0
    while(cont <=10){
        tab.innerHTML += `<option value="teste">${num} x ${cont} = ${num*cont}</option>`
        cont++
    }

}