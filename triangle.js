// get the form to js
let myform=document.getElementById('myform')

// add event
myform.addEventListener('submit',function(event){
    event.preventDefault()
    let base=Number(document.getElementById('base').value)
    let height=Number(document.getElementById('height').value)
    let area=trianglearea(base,height)
     document.getElementById('result').innerHTML=area
     myform.reset()
})

function trianglearea(a,b){
    let area=0.5*a*b
    return area
}