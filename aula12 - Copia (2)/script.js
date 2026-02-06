const data = new Date()
const ano = data.getFullYear()

var res = document.getElementById("result")
var age = document.getElementById("ano")
var fsex = document.getElementsByName("sex")
var pic = document.getElementById("i")
var genero = ""
function verificador(){
    if(age.value.length == 0  || age.value > ano){
        window.alert("preencha corretamente")
    }else{
        var idade = ano-Number(age.value)
        res.innerHTML = `<h2>voce tem ${idade} anos</h2>`
        if(fsex[0].checked){
            genero = "homem"
            pic.src = "img/bill.png"
        }
        else if(fsex[1].checked){
            genero = "mulher"
            pic.src = "img/billm.png"

        }
    }
}