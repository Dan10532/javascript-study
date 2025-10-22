// # TASK 1: Using Python or PHP or Java or Ruby or JavaScript
// # Write a program that prompts the user to enter the base and height of a triangle and returns its area.
// # Once you learn functions,revisit this and write this code inside a function.


function trianglearea(base, height) {
    return 0.5 * base * height;
}

let area = trianglearea(20, 10);

console.log(area);

// TASK 2: Using Python or PHP or Java or Ruby or JavaScript
// Prompt the user for a number either on a form input or the terminal. Depending on whether the number is even or odd, display  either “odd” or “even” to the user.
//  Hint: how does an even / odd number react differently when divided by 2?
// Once you learn functions,revisit this and write this code inside a function.


num4=Number(prompt("Enter a number"))
    if (num4 % 2 == 0) {
        console.log(`${num4} is even number`)
    }
    else {
        console.log(`${num4} is odd number`)
    }




// TASK 3: Using Python or PHP or Java or Ruby or JavaScript
// Write a program which gets a phone number from a form input or terminal. Validates the phone number by checking if it starts with +254.. or 07.. or 7… or 254.. or 01... or  1.. Convert the number to start with +254… 
// e.g if a user enters “0712345678”, the program should display “+254712345678”
// e.g if a user enters “0112345678”, the program should display “+254112345678”
// e.g if a user enters “712345678”, the program should display “+254712345678”
// Once you learn functions,revisit this and write this code inside a function.
let phonenumber = prompt('enter your number')

phonenumber = phonenumber.trim()
let validnumber = ""

if (phonenumber.startsWith('+254')) {
    validnumber = phonenumber
}
else if (phonenumber.startsWith('07')) {
    validnumber = "+254" + phonenumber.slice(1)
}
else if (phonenumber.startsWith('7')) {
    validnumber = "+254" + phonenumber
}
else if (phonenumber.startsWith('254')) {
    validnumber = "+" + phonenumber
}
else if (phonenumber.startsWith('01')) {
    validnumber = "+254" + phonenumber.slice(1)
}
else if (phonenumber.startsWith('1')) {
    validnumber = "+254" + phonenumber
}
else {
    validnumber = "invalid phone number"
}
console.log(validnumber)



// TASK 4: Using Python or PHP or Java or Ruby or JavaScript
// Write a program which accepts email as form input or from terminal. Validate the email by checking if it's a valid email. 
// Hint: Check if it contains an “@” symbol and “.” symbol.
// Once you learn functions,revisit this and write this code inside a function.

let email = prompt("enter your email ")
let validEmail = ""
if (email.indexOf("@") !== -1 && (email.indexOf(".") !== -1)) {
    validEmail = "valid email"
}
else {
    validEmail = "invalid email"
}
console.log(validEmail)

// TASK 5: Using Python or PHP or Java or Ruby or JavaScript
// Implement a program that takes 3 users  inputs from the terminal or the Browser, and stores them in three variables. Return the largest of the three. Do this without using the the inbuilt max () function!
// The goal of this exercise is to think about some internals that programs normally take care of for us. 
let num1 = Number(prompt("enter the first number"))
let num2 = Number(prompt("enter the second number"))
let num3 = Number(prompt("enter the third number"))

let largestnumber = ""

if (num1 > num2 && num1 > num3) {
    largestnumber = `${num1} is the largest`
}
else if (num2 > num1 && num2 > num3) {
    largestnumber = `${num2} is the largest`
}
else {
    largestnumber = `${num3} is the largest`
}
// TASK 6:Using Python or PHP or Java or Ruby or JavaScript
// Write a program that lets the user input a password. Give them only 4 attempts to check the passwords entered against “admin@123”. If the password is correct access is granted. After you show them a message , the account is blocked.
// Once you learn functions,revisit this and write this code inside a function.
let validpassword = "admin@123"
let attempts = 4

for (let i = 1; i <= attempts; i++) {
    let password = prompt("enter your password")
    if (password === validpassword) {
        console.log("access granted")
        break
    }
    else {
        let remainingattempts = attempts - i
        if (remainingattempts > 0) {
            alert(`Wrong password ${attempts} no of attempts remaining`)
        }
        else {
            console.log("Account blocked")
        }
    }

    // TASK 7: Using Python or PHP or Java or Ruby or JavaScript
    // Write that prompts the user to input student marks. The input should be between 0 and 100.Then output the correct grade:
    // A > 79 , B - 60 to 79, C  > 49 to 59, D - 40 to 49, E - less 40
    // Once you learn functions,revisit this and write this code inside a function.

    let marks = Number(prompt("enter your marks between 0 and 100"))
    let grade = ""
    if (marks < 0 || marks > 100) {
        grade = `the ${marks} is invalid please insert correct marks`
    }
    else if (marks > 79) {
        grade = "A"
    }
    else if (marks >= 60 && marks <= 79) {
        grade = "B"
    }
    else if (marks >= 49 && marks <= 59) {
        grade = "C"
    }
    else if (marks >= 40 && marks <= 49) {
        grade = "D"
    }
    else {
        grade = "E"
    }
    // TASK 8: Using Python or PHP or Java or Ruby or JavaScript
    // Write a program that takes as input the speed of a car e.g 80. If the speed is less than 70, it should print “Ok”. Otherwise, for every 5 km/s above the speed limit (70), it should give the driver one demerit point and print the total number of demerit points.
    // For example, if the speed is 80, it should print: “Points: 2”. If the driver gets more than 12 points, the function should print: “License suspended”.
    // Once you learn functions,revisit this and write this code inside a function.
    let speed = Number(prompt("enter the speed of a car"))
    if (speed < 70) {
        console.log("Ok")
    }
    else {
        let points = (speed - 70) / 5
        if (points > 12) {
            console.log('lincense suspended')
        }
        else {
            console.log(`points:${points}`)
        }
    }

    // TASK 9: Using Python or PHP or Java or Ruby or JavaScript
    // Write a program called stars. It should prompt the user for a number, and it should print the number of stars till the number entered.
    // Example If rows is 5, it should print the following:
    // *
    // **
    // ***
    // ****
    // *****.....
    // Once you learn functions,revisit this and write this code inside a function.

    let rows = 5
    for (let i = 1; i <= rows; i++) {
        console.log("*".repeat(i))
    }


    // TASK 10: Using Python or PHP or Java or Ruby or JavaScript
    // Write a program that calculates the total stock in a company from the array/list below if we know that the stock is the last digit in every array/list.

    // prods = [[‘omo’,’30kshs’,’300’], [‘milk’,’50kshs’,’200’],[‘bread’,’45kshs’,’359’], [‘coffee’,’5kshs’,’79’]]
    let prods = [['omo', '30kshs', '300'], ['milk', '50kshs', '200'], ['bread', '45kshs', '359'], ['coffee', '5kshs', '79']]
    let totalstock = ""
    for (let i = 0; i < prods.length; i++) {
        let stock = Number(prods[i][2])
        totalstock += stock
    }
    console.log(`totalstock: ${totalstock}`)
    // NB: ONCE YOU COPY AND PASTE THE LIST ABOVE,REWRITE THE SINGLE QUOTES AS THE ABOVE LIST WILL GIVE YOU AN ERROR.
    // Once you learn functions,revisit this and write this code inside a function.

    // TASK 11: Using Python or PHP or Java or Ruby or JavaScript
    // Write a program that takes the date of birth of a person and the program outputs the age in terms of years,months,days TODAY.datetime
    // Once you learn functions,revisit this and write this code inside a function.

    // TASK 12: Using Python or PHP or Java or Ruby or JavaScript
    // Write a program that prints the largest of 4 inputs taken as input from a user.
    // Once you learn functions,revisit this and write this code inside a function.
    mynum1 = Number(prompt('enter the first number'))
    mynum2 = Number(prompt('enter the second number'))
    mynum3 = Number(prompt('enter the third number'))
    mynum4 = Number(prompt('enter the fourth number'))

    if (mynum1 > mynum2 && mynum1 > mynum3 && mynum1 > mynum4) {
        console.log(`${mynum1} is the largest`)
    }
    else if (mynum2 > mynum1 && mynum2 > mynum3 && mynum2 > mynum4) {
        console.log(`${mynum2} is the largest`)
    }
    else if (mynum3 > mynum1 && mynum3 > mynum2 && mynum3 > mynum4) {
        console.log(`${mynum3} is the largest`)
    }
    else {
        console.log(`${mynum4} is the largest`)
    }
    // TASK 13: Using Python or PHP or Java or Ruby or JavaScript or C# or Go
    // Write a program that takes the email and password as input from a user and checks if they are equal to “admin@mail.com” and password is “Admin@123” , if so then print  “Login is Successful” and if not print “Invalid username or password”. ONLY accept 3 tries after which it notifies you that you have been blocked.
    // Once you learn functions,revisit this and write this code inside a function.
    let correctemail = "admin@mail.com"
    let correctpassword = "Admin@123"
    let attempts = 3

    for (let i = 1; i <= attempts; i++) {
        let email = prompt("enter your email")
        let mypassword = prompt("enter your password")
        if (email === correctemail && mypassword === correctpassword) {
            console.log("login is successful")
            break
        }
        else {
            let remaining = attempts - i
            if (remaining > 0) {
                console.log("Invalid username or password")
            }

            else {
                console.log("you have been blocked")
            }
        }
    }
// TASK 14: Using Python or PHP or Java or Ruby or JavaScript
// Write a program that takes input of 2 values and adds them. The program should only accept numbers and floats only or otherwise display an error “invalid character entered” and take the user to re-enter the inputs .
// Once you learn functions,revisit this and write this code inside a function.

let Mnum1=Number(prompt("Enter first number"))
let Mnum2=Number(prompt("Enter second number"))

if(isNaN(Mnum1)&& isNaN(Mnum2)){
    let sum=Mnum1 + Mnum2
}
else{
    console.log("invalid character entered")
}



// TASK 15: Using Python or PHP or Java or Ruby or JavaScript
// Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF.
// To find the Kenya NHIF Rate using THIS LINK:
// Write a normal program but use functions if you feel comfortable.

// TASK 16: Using Python or PHP or Java or Ruby or JavaScript
// Continue with the program above, then use  the gross salary to find the NSSF.
// To find the Kenya NSSF Rate  using 6% of the Gross Salary. BUT ONLY A MINIMUM OF 18,000 Gross Salary CAN BE USED IN NSSF.
// Write a normal program but use functions if you feel comfortable.

// Task 17: Using Python or PHP or Java or Ruby or JavaScript
// Continue with the same program and calculate an individual’s NHDF using:
//  i.e NHDF = gross_salary *  0.015
// Write a normal program but use functions if you feel comfortable.

// Task 18: Using Python or PHP or Java or Ruby or JavaScript
// Calculate the taxable income.
// i.e taxable_income = gross salary - (NSSF + NHDF + NHIF)
// Write a normal program but use functions if you feel comfortable.

// TASK 19: Using Python or PHP or Java or Ruby or JavaScript
// Continue with the same program and find the person's PAYEE using the taxable income above.
// Find the Kenya PAYEE Tax Rate using THIS LINK
// Write a normal program but use functions if you feel comfortable.

// Task 20: Using Python or PHP or Java or Ruby or JavaScript
// Continue with the same program and calculate an individual’s Net Salary using:
//  net_salary = gross_salary - (nhif + nhdf +  nssf + payee)

// Write a normal program but use functions if you feel comfortable.
