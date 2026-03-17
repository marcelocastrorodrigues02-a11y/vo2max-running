// CALCULADORA DE PACE

function calcularPace(){

let distancia = document.getElementById("distancia").value
let min = document.getElementById("tempoMin").value
let seg = document.getElementById("tempoSeg").value

let tempoTotal = (parseInt(min) * 60) + parseInt(seg)

let pace = tempoTotal / distancia

let paceMin = Math.floor(pace / 60)
let paceSeg = Math.round(pace % 60)

// SALVAR PACE DO ALUNO
localStorage.setItem("paceAluno", pace)

document.getElementById("resultadoPace").innerHTML =
"Pace médio: " + paceMin + ":" + paceSeg + " /km"

}


// SIMULADOR DE PROVA

function simular(){

let min = document.getElementById("paceMin").value
let seg = document.getElementById("paceSeg").value

let pace = (parseInt(min) * 60) + parseInt(seg)

let distancias = [5,10,21,42]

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