var userName = " " // assigning an open string value to username

if (userName = "Jack") {  
console.log("Hello " + userName)
} else {
    console.log ("hello")
}
var userQuestion = "Am I gonna marry Molly?" // input Q here
console.log(userName + "'s question is: " + userQuestion) 

var randomNumber = Math.floor(Math.random() * 8);

var eightBall = " "

if (randomNumber == 0) {
    (eightBall = "Hell nah")
    console.log(eightBall)
}
else if (randomNumber == 1) {
    (eightBall = 'It is certain')
    console.log(eightBall) 
}
else if (randomNumber == 2) {
    (eightBall = 'It is decidedly so')
    console.log(eightBall)
}
else if (randomNumber == 3) {
    (eightBall = 'Reply hazy try again')
    console.log(eightBall)
} 
else if (randomNumber == 4) {
    (eightBall = 'Cannot predict now')
    console.log(eightBall)
} 
else if (randomNumber == 5) {
    (eightBall = 'Stop doing this, get a life')
    console.log(eightBall)
}
else if (randomNumber == 6) {
    (eightBall = 'My sources say no')
    console.log(eightBall)
}
else if (randomNumber == 7) {
    (eightBall = 'Outlook not so good')
    console.log(eightBall)
}
else if (randomNumber == 8) {
    (eightBall = 'Signs point to yes')
    console.log(eightBall)
}else{ 
    console.log("error, please try again")
}
