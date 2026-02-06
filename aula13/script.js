var cont = document.getElementById("in")
var fim = document.getElementById("f")
var passo = document.getElementById("p")
var resp = document.getElementById("resul")

function contagem(){
    if(cont.value.length == 0 || fim.value.length == 0 || passo.value.length == 0){
        window.alert("ERRO")
    }

    else{
        if(Number(cont.value) < Number(fim.value)){
            for(c = Number(cont.value); c <= Number(fim.value); c += Number(passo.value)){
                resp.innerHTML += `${c} => `
        }
        }else{
            for(c = Number(cont.value); c >= Number(fim.value); c -= Number(passo.value)){
                resp.innerHTML += `${c} => `

        }
        }
            resp.innerHTML += "fim"
        }
        }