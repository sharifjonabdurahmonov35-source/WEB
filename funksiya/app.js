//  1.JavaScriptda Funksiyalar (Functions)
// Funksiya bu muayyan vazifani bajarish uchun yozilgan qayta ishlatiladigan kod blokidir. JavaScript-da funksiya yaratishning 3 asosiy usuli mavjud:

// A. Function Declaration (Funksiya eloni)
// Bu usulda funksiya function kalit so'zi va uning nomi bilan elon qilinadi. Bu turdagi funksiyalar Hoisting (ko'tarish) xususiyatga ega, ya'ni ularni kodda elon qilishdan oldin ham chiqarish mumkin.

function fuu(a, b){
    return a*b


}
console.log (fuu(4, 2));



function hero(ism){
    return `salom mening ismim ${ism}`
}
console.log(hero('Sharifjon'));






// B. Function Expression (Funksional ifoda)
//Bu usulda funksiya anonim (nomsizholatda biror o'zgaruvchiga (const yoki let ) qiymat sifatida beriladi. Ular hosting bo'lmaydi, shuning uchun ularni faqat elon qilinganidan keyingina chaqirish mumkin.

const y = function(ism, yosh, ish){
    return `salom mening ismim ${ism}, yoshim ${yosh}da,  Men ${ish} bo'lib ishlayman`
}
console.log(y(`Sharifjon`, 17, `dasturchi`));
const x = function(b,s){
    console.log(b+s);
    
}
x(30, 20)





// C. Arrow function (Strelkali funksiya)
//ES6 (ECMAScript 2015) bilan kelgan qisqaroq va zamonaviy sintaksis. Ular => (strelka) belgisi yordamida yoziladi va o'zining this kontekstiga ega emasligi bilan ajralib turadi.

const arrowwww = (yosh)=>{
    return `salom mening yoshim ${yosh}`
}
console.log(arrowwww(40));
//Qisqartmasi
const arroww = (b, d) => `salom mening ismim` + b
console.log(arroww(40,20));



























//  1.JavaScriptda Funksiyalar (Functions)
// Funksiya bu muayyan vazifani bajarish uchun yozilgan qayta ishlatiladigan kod blokidir. JavaScript-da funksiya yaratishning 3 asosiy usuli mavjud:

// A. Function Declaration (Funksiya eloni)
// Bu usulda funksiya function kalit so'zi va uning nomi bilan elon qilinadi. Bu turdagi funksiyalar Hoisting (ko'tarish) xususiyatga ega, ya'ni ularni kodda elon qilishdan oldin ham chiqarish mumkin.

// B. Function Expression (Funksional ifoda)
//Bu usulda funksiya anonim (nomsizholatda biror o'zgaruvchiga (const yoki let ) qiymat sifatida beriladi. Ular hosting bo'lmaydi, shuning uchun ularni faqat elon qilinganidan keyingina chaqirish mumkin.


// C. Arrow function (Strelkali funksiya)
//ES6 (ECMAScript 2015) bilan kelgan qisqaroq va zamonaviy sintaksis. Ular => (strelka) belgisi yordamida yoziladi va o'zining this kontekstiga ega emasligi bilan ajralib turadi.

































//            _____________________
//           / .---.         .---. \
//          /____|______|______|____\
//          \00000 ^  \o|o/  ^ 00000/
//           \                     /
//            \        ||        /
//             \                 /
//              \_______________/
//























// 2. Korinish sohalari (Scopes)
// Scopes (soha) - bu o'zgaruvchilar va funksiyalari dasturining qaysi qismidan turib foydalanish mumkinligini belgilovchi qoida. JavaScript- da uchta asosiy Scope turi mavjud:

// A. Global Scope (Global soha)
// Agar o'zgaruvchi har qanday funksiya yoki blok ({}) tashqarisida elon qilinsa, u global hisoblanadi. Uni dasturning istalgan joyida (funksiyalar  ichida ham ) o'qish va o'zgartirish mumkin.

// B. Function Scope (Funksiya sohasi)
// Funksiya ichida (var, let, yoki const bilan) elon qilingan o'zgaruvchilar faqat shu funksiyaning o'z ichida ko'rinadi. Funksiyadan tashqariga chiqib bo'lmaydi.

// C. Block Scope (Blok sohasi)
//Blok deganda jingalak qavslar {} (maslan if, for, while shartlari yoki oddiy qavslar ) tushuniladi. Let const kaliti so'zlari yordamida yaratilgan o'zgaruvchilar faqat o'zi joylashgan blok ichida yashaydi (Block scope). (Eslatman: var blok sohasini tan olmaydi, u faqat funksiya orqali chegaralanadi).










































































































