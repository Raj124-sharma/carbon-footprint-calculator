function showPage(id){

document.querySelectorAll(".page").forEach(function(p){
p.classList.remove("active")
})

document.getElementById(id).classList.add("active")

console.log("Page changed to:", id)

}

const country = document.getElementById("country")
const state = document.getElementById("state")
const city = document.getElementById("city")

async function loadCountries(){

const res = await fetch("https://countriesnow.space/api/v0.1/countries/positions")
const data = await res.json()

country.innerHTML = "<option>Select Country</option>"

data.data.forEach(function(c){
let opt = document.createElement("option")
opt.value = c.name
opt.textContent = c.name
country.appendChild(opt)
})

console.log("Countries loaded")

}

country.addEventListener("change", async function(){

state.innerHTML = "<option>Loading...</option>"
city.innerHTML = "<option>Select City</option>"

const res = await fetch("https://countriesnow.space/api/v0.1/countries/states",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
country: country.value
})
})

const data = await res.json()

state.innerHTML = "<option>Select State</option>"

data.data.states.forEach(function(s){
let opt = document.createElement("option")
opt.value = s.name
opt.textContent = s.name
state.appendChild(opt)
})

console.log("States loaded")

})

state.addEventListener("change", async function(){

city.innerHTML = "<option>Loading...</option>"

const res = await fetch("https://countriesnow.space/api/v0.1/countries/state/cities",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
country: country.value,
state: state.value
})
})

const data = await res.json()

city.innerHTML = "<option>Select City</option>"

data.data.forEach(function(c){
let opt = document.createElement("option")
opt.textContent = c
city.appendChild(opt)
})

console.log("Cities loaded")

})

loadCountries()

let myChart

function calculate(){

console.log("🔥 CALCULATE FUNCTION CALLED")

let t = parseFloat(document.getElementById("transport").value) * 0.21 || 0
let e = parseFloat(document.getElementById("electricity").value) * 0.5 || 0
let f = parseFloat(document.getElementById("food").value) || 0

let total = t + e + f

document.getElementById("resultBox").style.display = "block"

document.getElementById("resultText").innerText =
total.toFixed(2) + " kg CO₂ per month"

if(myChart) myChart.destroy()

myChart = new Chart(document.getElementById("chart"),{
type:"bar",
data:{
labels:["Transport","Electricity","Food"],
datasets:[{
label:"Carbon Emission",
data:[t,e,f],
backgroundColor:["#2e8b57","#66cdaa","#3cb371"]
}]
}
})

let record = {
country: country.value,
state: state.value,
city: city.value,
transport: t,
electricity: e,
food: f,
total: total
}

console.log("📦 Sending data to backend:", record)

// local storage

let data = JSON.parse(localStorage.getItem("carbonData")) || []
data.push(record)
localStorage.setItem("carbonData", JSON.stringify(data))

// 🔥 SEND TO BACKEND

fetch("http://localhost:5000/add-data",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(record)
})
.then(async res => {

if(!res.ok){
throw new Error("Server response not OK")
}

return res.json()

})
.then(data=>{
console.log("✅ Server Response:",data)
})
.catch(err=>{
console.error("❌ Backend connection failed:",err)
})

}

// charts

new Chart(document.getElementById("aboutChart"),{
type:"line",
data:{
labels:["2000","2005","2010","2015","2020","2023"],
datasets:[{
label:"Global CO₂ Emissions",
data:[25,29,33,35,34,37],
borderColor:"#2e8b57",
fill:false,
tension:0.3
}]
}
})

new Chart(document.getElementById("overallChart"),{
type:"doughnut",
data:{
labels:["Transport","Electricity","Food"],
datasets:[{
data:[40,35,25],
backgroundColor:["#2e8b57","#66cdaa","#3cb371"]
}]
}
})