//Scope bu bir qancha kodlarni saqlab turish uchun ishlatiladigan blog xissoblanadi 3 xil scope mavjud =>1. function scope 2.global scope 3 .blog scope xissoblanadi.


//global scope har qanday funksiya yoki blokdan yoki tashqaridan elon qilingan o'zgaruvchilar global miqyosda bo'ladi va ularga scriptning istalgan joyidan kirish
//Function scope, Global scope, Blog scope // 
let globalvar = 'Hello global scope'
function fuu(){
    console.log(globalvar);
}
fuu()

let Qiyinroq = 5000;

function deposit(amount) {
    Qiyinroq += amount;
}
function withdraw(amount) {
    Qiyinroq -= amount;
}
deposit(2000);
withdraw(1500);

console.log(Qiyinroq);




let userName = "Laylo";
let userAge = 20;

function showUser() {
    console.log(`${userName} ${userAge} yoshda`);
}

function changeAge() {
    userAge += 5;
}

changeAge();
showUser();





let userScore = 100;
function addScore() {
    userScore += 10; 
}
console.log(userScore);


const nome = "UzDeawo";
function printSite(){
     console.log(nomi); 
}
printSite();


var theme = "dark";
function changegames() { theme = "light"; }
changegames();







function hero(){
    let name ="gani"
    console.log(name);
    
}
hero()
console.log(name); /error/


function calculate() {
    let boshlanish = 100;
    let quantity = 5;

    function totalboshlanish() {
        let discount = 20;
        return boshlanish * quantity - discount;
    }

    console.log(totalboshlanish());
}

calculate();

function birdaniga() {
var price = 5000;
console.log(price);
}

function getmerceders() {
let name = "T80";
console.log(name);
}



function calculator() {
const tax = 0.12;
return tax;
}


function screen() {
var code = 1234;
console.log(code);
}




// block scope

{
    let suu = 'salom'
    console.log(fuu);
    
}
console.log(suu);




if (true) {
let age = 20;
console.log(age);
}



for (let i = 0; i < 3; i++) {
let Informatsiyalangan = "Test";
console.log(Informatsiyalangan);
}