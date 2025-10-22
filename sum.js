// get form input of 2 numbers add them then display the sum

const myForm =document.getElementById('form')
myForm.addEventListener('submit',function(event){
    // stop page refresh
    event.preventDefault()
    // Get form input to js
    let firstnumber =Number(document.getElementById('fnumber').value)
    let secondnumber = Number(document.getElementById('snumber').value)
    let sum=firstnumber+secondnumber
    document.getElementById('main').innerHTML=sum
})