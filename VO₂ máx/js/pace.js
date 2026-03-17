function calcularPace(){

let distancia = document.getElementById("distancia").value
let min = document.getElementById("tempoMin").value
let seg = document.getElementById("tempoSeg").value

let tempoTotal = (parseInt(min) * 60) + parseInt(seg)

let pace = tempoTotal / distancia

let paceMin = Math.floor(pace / 60)
let paceSeg = Math.round(pace % 60)

document.getElementById("resultadoPace").innerHTML =
"Pace médio: " + paceMin + ":" + paceSeg + " /km"

}