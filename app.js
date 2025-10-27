async function apicall(){
//get request
let result = await fetch("https://meowfacts.herokuapp.com/")//server link to fetch method by default it willl make get request
let finalresult =await result.json()
let ultimateresult=finalresult.data[0]
document.getElementById('finalfacts').innerText=ultimateresult//console.log(finalresult)
}
