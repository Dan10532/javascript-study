// get the form to js
let myForm = document.getElementById('form')
// listen to events in the form (like the actions happening that is Submit)
myForm.addEventListener('submit', function (event) {
    // stop page refresh
    event.preventDefault()
    // Get form input to js
    let firstname = document.getElementById('fname').value
    let lastname = document.getElementById('lname').value
    let Email = document.getElementById('email').value
// send back to table
    // document.getElementById('fntd').innerHTML = firstname
    //  document.getElementById('lntd').innerHTML = lastname
    //   document.getElementById('tdemail').innerHTML = Email

    //   select table element
    let mytablebody = document.querySelector('#mytable tbody')

    // create a new row in tbody
    let myrow=document.createElement('tr')
    // create td(cell) and insert it to myrow
    myrow.innerHTML =`<td>${firstname}</td><td>${lastname}</td><td>${Email}</td>`

    // add row to the table
    mytablebody.appendChild(myrow)

    // refresh
    myForm.reset()
})