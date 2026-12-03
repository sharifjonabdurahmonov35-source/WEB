let ism = prompt ("Ismingiz nima")
alert("Salom, " + ism + "!");

let email = prompt ("Kerakli email ni kiriting")
alert("Dasturimizga xush kelipsiz, "  + "!");


let tyil = Number(prompt("Qaysi yilda tug'ilgansiz?"));
let qayerda = prompt ("Qyerda tug'ilgansiz")
let yosh = 2026 - tyil;
alert("Siz " + yosh + " yoshdasiz va " + qayerda + "da tug'ilgansiz"); 



let boy = Number(prompt("To'rtburchakning bo'yi?"));
let en = Number(prompt("To'rtburchakning eni?"));
let perimetr = (boy + en) * 2;
let yuzi = boy * en;
alert("Perimetri: " + perimetr + ", Yuzi: " + yuzi);


let a = Number(prompt("Birinchi sonni kiriting:"));
let b = Number(prompt("Ikkinchi sonni kiriting:"));
let yigindi = a + b;
let kopaytma = a * b;
let ayirma = a - b;
alert("Yig'indi: " + yigindi + "\nKo'paytma: " + kopaytma + "\nAyirma: " + ayirma);


let name = prompt("Ismingiz nima?");
let fam = prompt("Familiyangiz nima?");
alert(fam + " " name);

let a = Number(prompt("Birinchi son:"));
let b = Number(prompt("Ikkinchi son:"));
let amal = prompt("Amal belgisi (+, -, *, /):");
let natija;
if (amal === "+") natija = a + b;
else if (amal === "-") natija = a - b;
else if (amal === "*") natija = a * b;
else if (amal === "/") natija = a / b;
else natija = "Noto'g'ri amal";
alert("Natija: " + natija);