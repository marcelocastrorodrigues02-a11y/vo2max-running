function simular(){

let min = document.getElementById("paceMin").value
let seg = document.getElementById("paceSeg").value

let pace = (parseInt(min) * 60) + parseInt(seg)

let distancias = [5,10,21]

let resultado = ""

distancias.forEach(function(d){

let tempo = pace * d

let h = Math.floor(tempo / 3600)
let m = Math.floor((tempo % 3600) / 60)
let s = tempo % 60

resultado += d + "km → " + h + ":" + m + ":" + s + "<br>"

})

document.getElementById("resultadoProva").innerHTML = resultado

}