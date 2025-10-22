// prompt the user of firstname and lastname then display the fullname

// let firstname=prompt("enter your first name")
// let lastname=prompt("enter your last name")

// let fullname=firstname+' '+lastname

// document.getElementById("name").innerHTML=fullname


const myForm =document.getElementById('form')

myForm.addEventListener('submit',function(event){
    // stop page refresh
    event.preventDefault()
    let firstname =document.getElementById('fname').value
    let lastname = document.getElementById('lname').value
    let fullname=firstname+' '+lastname
    document.getElementById('main').innerHTML=fullname
})