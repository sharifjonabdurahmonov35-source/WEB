//Variable — ma’lumotni vaqtincha saqlash uchun ishlatiladigan nomlangan joy.
//Masalan:
//JavaScript
let ism = "Sharifjon";
let yosh = 17;

console.log(ism);
console.log(yosh);
Natija:
Plain text
Sharifjon
17
//1. let
//let o‘zgaruvchining qiymatini keyinchalik o‘zgartirish mumkin bo‘lganda ishlatiladi.
//JavaScript
let yosh = 17;

yosh = 18;

console.log(yosh);
Natija:
Plain text
18
//2. const
const bilan yaratilgan o‘zgaruvchiga keyinchalik yangi qiymat berib bo‘lmaydi.
JavaScript
const ism = "Ali";

console.log(ism);
//Bunday qilish mumkin emas:
//JavaScript
const ism = "Ali";
ism = "Vali"; // Xato
//3. var
var — JavaScript'ning eski usuldagi o‘zgaruvchi e’lon qilish turi.
//JavaScript
var yosh = 17;
yosh = 18;

console.log(yosh);
//Hozirgi JavaScript'da odatda let va const ishlatiladi, var esa eski kodlarda ko‘proq uchraydi.
//4. O‘zgaruvchiga har xil ma’lumot berish
JavaScript
let ism = "Sharifjon";    // String
let yosh = 17;            // Number
let student = true;       // Boolean
let ball = 95.5;          // Number
//5. O‘zgaruvchi nomlash qoidalari
To‘g‘ri:
JavaScript
let ism;
let yosh17;
let userName;
let myAge;
Noto‘g‘ri:
JavaScript
let 17yosh;     // xato
let user-name;  // xato
JavaScript'da o‘zgaruvchi nomini raqam bilan boshlash mumkin emas.
//6. camelCase
JavaScript'da bir nechta so‘zdan iborat nomlarda ko‘pincha camelCase ishlatiladi:
JavaScript
let firstName = "Ali";
let lastName = "Valiyev";
let userAge = 17;