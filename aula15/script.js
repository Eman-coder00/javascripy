var valor = document.getElementById("num")
var opc = document.getElementById("list")


function analisar(){
    valor = Number(valor.value)        
    var valores = []
    while(valor>=1 && valor<=100){
        valores.push(valor)
        opc.innerHTML+= `<option value="teste"> ${valor} foi adicionado </option>`
}
}