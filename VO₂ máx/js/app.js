// MENU MOBILE

function abrirMenu(){

const menu = document.getElementById("menu")

if(!menu) return

if(menu.style.display === "flex"){
menu.style.display = "none"
}else{
menu.style.display = "flex"
}

}


// BOTÃO VOLTAR AO TOPO

const topo = document.getElementById("topo")

if(topo){

window.addEventListener("scroll", function(){

if(window.scrollY > 300){
topo.style.display = "block"
}else{
topo.style.display = "none"
}

})

}


// ANIMAÇÃO SUAVE AO CLICAR NO MENU

const links = document.querySelectorAll("nav a")

links.forEach(link => {

link.addEventListener("click", function(e){

const destino = this.getAttribute("href")

if(destino && destino.startsWith("#")){

e.preventDefault()

const secao = document.querySelector(destino)

if(secao){
secao.scrollIntoView({
behavior:"smooth"
})
}

}

})

})


// =============================
// TREINAMENTOS DO ALUNO
// =============================

function abrirTreinos(){

let div = document.getElementById("conteudoAluno")

if(!div) return

div.innerHTML = `

<h2>Seus Treinamentos</h2>

<div class="cards">

<div class="card">
<h3>Intervalado</h3>
<p>
10 min aquecimento<br>
6x 400m forte<br>
1 min trote<br>
10 min desaquecimento
</p>
</div>

<div class="card">
<h3>Longão</h3>
<p>
12km em ritmo confortável<br>
Zona Z2
</p>
</div>

</div>

`

}


// =============================
// ZONAS DE TREINO
// =============================

function verZonas(){

let pace = localStorage.getItem("paceAluno")

if(!pace){
alert("Calcule seu pace primeiro na calculadora.")
return
}

pace = parseFloat(pace)

let z1 = (pace * 1.20).toFixed(2)
let z2 = (pace * 1.10).toFixed(2)
let z3 = pace.toFixed(2)
let z4 = (pace * 0.95).toFixed(2)
let z5 = (pace * 0.90).toFixed(2)

let div = document.getElementById("conteudoAluno")

if(!div) return

div.innerHTML = `

<h2>Suas Zonas de Treinamento</h2>

<div class="cards">

<div class="zona">Z1 Recuperação → ${z1}</div>
<div class="zona">Z2 Aeróbica → ${z2}</div>
<div class="zona">Z3 Ritmo → ${z3}</div>
<div class="zona">Z4 Limiar → ${z4}</div>
<div class="zona">Z5 VO₂max → ${z5}</div>

</div>

`

}