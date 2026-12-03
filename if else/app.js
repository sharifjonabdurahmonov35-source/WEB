// Conditional Statements => if else else if, swtich case ,Ternary Operator 
// 1. if (Agar)
// Izoh: Eng asosiy shart operatori. Qavs ichidagi shart true (to‘g‘ri) bo‘lsagina, figurali qavs {} ichidagi kod bajariladi.

// 2. if - else (Agar ... aks holda)
// Izoh: Ikki yo‘ldan birini tanlash uchun ishlatiladi. if sharti true bo‘lsa birinchi blok, false bo‘lsa else bloki ishlaydi.

// 3. if - else if - else (Ketma-ket shartlar)
// Izoh: Uch va undan ortiq shartlarni tekshirish uchun ishlatiladi. Yuqoridan pastga qarab tekshirib keladi va birinchi true     bo‘lgan blokni bajarib, qolganlarini tashlab o‘tib ketadi.

// 4. Ternary Operator (Qisqa shart operatori: ? 🙂
// Izoh: Oddiy if-else shartini bir qatorda ixcham yozish usuli. Syntax: shart ? 'True bo'lsa' : 'False bo'lsa'

// 5. Nested Conditions (Ichma-ich shartlar)
// Izoh: Bir shart bloki ichida boshqa bir shartni tekshirish.


// 6. Mantiqiy operatorlar bilan birga qo‘llash (&&, ||, !)
// Izoh: Bir nechta shartlarni birlashtirish uchun ishlatiladi.

// && (AND / Va) — Barcha shartlar true bo‘lishi kerak.

// || (OR / Yoki) — Kamida bitta shart true bo‘lsa yetarli.

// ! (NOT / Emas) — Qiymatni teskarisiga o‘giradi.

// 7. switch - case (Tanlash operatori)
// Izoh: Bitta o‘zgaruvchining qiymatini turli variantlarga (case) tenglashtirib ko‘rish uchun ishlatiladi. Har bir case oxirida break qo‘yish muhim (aks holda keyingi case’larga ham o‘tib ketadi).

let age = 14

if(age >= 18){
    console.log('voyaga yetgansiz');
}else{
    console.log('siz voyaga yetmagansiz');
}

let password = +prompt('parol kirgiz')
if(password === 1234){
    alert('parol togri')
}else{
    alert('xato')
}

let traficLight = 'Qizil'
if (traficLight === 'Yashil') {
    console.log('Gazi bos');
} else if (traficLight === 'Sariq') {
    console.log('Tayorlan');
} else if (traficLight === 'Qizil') {
    console.log('Toxta');
}else{
    console.log('Aqa baqa qarib utib ket');
}

let ruxsatnoma = true

console.log(ruxsatnoma ? 'mashina xaydash mumkun' : 'ruxsatnoma yoq');

let week = 3

switch(week){
    case 1:
        console.log('Dushanba');
        break
        case 2:
            console.log('Seshanba');
            break
            case 3:
                console.log('Chorshanba');
                break
                case 4:
                    console.log('Payshanba');
                    break
                    case 5:
                        console.log('Juma');
                        break
                        case 6:
                            console.log('Shanba');
                            break
                            default:
                            console.log('Dam olish kuni');
}





//Vazifa

let son = 5;

if (son > 0) {
    alert("Sonlar");
}



let yosh = 18;

if (yosh >= 18) {
    alert("Siz voyaga yetgansiz");
}




let ball = 75;

if (ball >= 60) {
    alert("Siz imtihondan o'tdingiz");
}



let son = 8;

if (son % 2 === 0) {
    alert("Bu juft son");
}




let son = 8;

if (son % 2 === 0) {
    alert("Bu juft son");
}




let parol = "12345";

if (parol === "12345") {
    alert("Parol to'g'ri");
}



let harorat = 30;

if (harorat > 25) {
    alert("Havo issiq");
}




let pul = 50000;
let narx = 30000;

if (pul >= narx) {
    alert("Sotib olishingiz mumkin");
}




let a = 15;
let b = 10;

if (a > b) {
    alert("a soni b dan katta");
}



let ism = "Ali";

if (ism === "Ali") {
    alert("Salom, Ali!");
}




let jon = 100;

if (jon > 0) {
    alert("O'yin davom etmoqda");
}












let age = 14

if(age >= 18){
    console.log('voyaga yetgansiz');
}else{
    console.log('siz voyaga yetmagansiz');
    
}


let uylanish = 25

if(uylanish >= 18){
    console.log('Uylanishga tayyorsiz');
}else{
    console.log('hali yosh siz');
}

let Oqishga = 14

if(Oqishga >= 14){
    console.log("Vaqt bo'ldi");
}else{
    console.log('Shoshil kech qolding');
    
}


let Insitut = 18

if(Insitut >= 18){
    console.log("Shoshil");
}else{
    console.log(' Hali yoshsan');
    
}


let Maktab = 5

if(Maktab >= 7){
    console.log("Maktab kutmoqda");
}else{
    console.log('Hali bolakaysiz');
    
}


let tugilgan = 2009

if(tugilgan >= 2009){
    console.log("Tabrik");
}else{
    console.log('?');
    
}



let Yirtqich = 2

if(Yirtqich >= 10){
    console.log("good");
}else{
    console.log('boshqa qaytarilmasin');
    
}




let birthday = 15

if(birthday >= 15){
    console.log("🎁🎁🎁🎁🎁🎁🎁🎁");
}else{
    console.log('?');
    
}


let today = 15

if(today >= 17){
    console.log("👌👌");
}else{
    console.log('😒😒');
    
}






let password = +prompt('parol kirgiz')
if(password === 1234){
    alert('parol togri')
}else{
    alert('xato')
}


let email = +prompt('Emailingizni kirgizing')
if(email = 'sharifjon'){
    alert("Parol to'g'ri")
}else{
        alert("notog'ri")
}


let yoshingiz = +prompt('yoshingiz')
if(yoshingiz === 17){
    alert('👌👌')
}else{
    alert('❌!❌')
}

let name = +prompt('Ismingiz')
if(name = 'Sharifjon'){
    alert('✅✅✅✅✅✅Ishizga omat ')
}else{
    alert('xato')
}







let traficLight = 'Sariq'
if (traficLight === 'Yashil') {
    console.log('Gazi bos');
} else if (traficLight === 'Sariq') {
    console.log('Tayorlan');
} else if (traficLight === 'Qizil') {
    console.log('Toxta');
}else{
    console.log('Aqa baqa qarib utib ket');
}


let mainday = 'Juma'
if (mainday === 'Seshanba') {
    console.log("O'qish kuni");
    
} else if (mainday === 'Chorshanba') {
    console.log('Dam olish kuni');
} else if (mainday === 'Payshanba') {
    console.log("kolej");
} else if (mainday === 'Juma') {
    console.log('Juma namoziga ');
}
    

let birth = '2009'
if (birth === '15') {
    console.log("Tug'ilgan kun");
    
} else if (birth === '2009') {
    console.log("Tug'ilgan yil");
} else if (birth === 'Iyun') {
    console.log("Tug'ilgan oy");
} 
    

let Noutbookmodel = 'Hp'
if (Noutbookmodel === 'Hp') {
    console.log("Yaxshi ishlaydi qotishlar yo'q avlodiga qarab noutbook va kampyuterlar");
    
} else if (Noutbookmodel === 'Asus rog') {
    console.log('Igravoy xarakterga ega gaming noutbook va kampyuterlar');
} else if (Noutbookmodel === 'Payshanba') {
    console.log("kolej");
} else if (Noutbookmodel === 'Surface') {
    console.log('Chidamli patareyasi uzoq ga yetadi oddiy ishlar uchun  noutbook va kampyuterlar');
}


let animals = 'Sher'
if (animals === 'Sher') {
    console.log("Yirtqich va odamlarni gapiga qaraganda Hayvonlar quroli deb ham ataladi");
    
} else if (animals === 'Sigir') {
    console.log("Oddiy qilib aytganda uy hayvoni o'txo'r");
} else if (animals === 'it') {
    console.log("uyam uy hayvoni lekin uni ham yirtqichlari bor ");
} 


let Season = 'Yoz'
if (Season === 'Bahor') {
    console.log("Bahor fasli kelishi bilan kunlar isiydi daraxtlar gullaydi dalalar yamyashil tusga kiradi");
    
} else if (Season === 'Yoz') {
    console.log("Yoz yillerning  eng issiq fasillaridan bir. Yoz kelishi bilan kunlar uzayadi, quyosh charaqlab nur sochadi  ");
} else if (Season === 'Kuz') {
    console.log("kuz yilning eng go'zal fasillaridan biri. Kuz kelishi bilan havo salqinlanadi daraxtlar barglari sarg'ayadi.");
} else if (Season === 'Qish') {
    console.log("Qish bu yilning eng oppoq tusga kiradigan fasil dur. Qish faslida havo juda soviydi va oppoq qor yog'adi");
} 




let Oligohlar = 'Insitut'
if (Oligohlar === 'Insitut') {
    console.log("Muayyan soha yoki bir nechta yaqin sohalar bo'yicha mutaxasislar tayyorlaydigan oliy talim muassasi xisoblanadi.");
    
} else if (Oligohlar === 'Universitet') {
    console.log("Turli yo'nalishlarda mutaxasislar tayyorlaydigan oliy talim muassasi. ");
} else if (Oligohlar === 'Akademiya') {
    console.log("muayyan soxa bo'yicha yuqori malakali mutaxasislar tayyorlashga ixtisoslashgan matn ");

} 



let Qism = 'CPU';

if (Qism === 'CPU') {
    console.log("Bu protsessor.");
} else if (Qism === 'GPU') {
    console.log("Bu video karta.");
} else if (Qism === 'RAM') {
    console.log("Bu tezkor xotira.");
} else if (Qism === 'SSD') {
    console.log("Bu ma'lumot saqlash qurilmasi.");
} else {
    console.log("Bunday qism topilmadi.");
}



let Transport = 'Mashina';

if (Transport === 'Mashina') {
    console.log("Mashina yo'lda yuradi.");
} else if (Transport === 'Samolyot') {
    console.log("Samolyot osmonda uchadi.");
} else if (Transport === 'Kema') {
    console.log("Kema suvda suzadi.");
} else if (Transport === 'Poyezd') {
    console.log("Poyezd temir yo'lda yuradi.");
} else {
    console.log("Bunday transport topilmadi.");
}




let Til = 'JavaScript';

if (Til === 'JavaScript') {
    console.log("Web sahifalarni interaktiv qiladi.");
} else if (Til === 'Python') {
    console.log("Sun'iy intellektda ham ishlatiladi.");
} else if (Til === 'HTML') {
    console.log("Web sahifaning tuzilishini yaratadi.");
} else if (Til === 'CSS') {
    console.log("Web sahifaga dizayn beradi.");
} else {
    console.log("Bu til ro'yxatda yo'q.");
}


let yoshNatija = 19;
console.log(yoshNatija >= 18 ? "Voyaga yetgan" : "Voyaga yetmagan");


let imtihon = 75;
console.log(imtihon >= 80 ? "O'ttingiz" : "O'tolmadiz");


let  = 75;
console.log(imtihon >= 80 ? "O'ttingiz" : "O'tolmadiz");

let harorat = 10;
console.log(harorat >= 20 ? "Havo issiq" : "Havo sovuq");

let parol = 12345;
console.log(parol === 12345 ? "Parol to'g'ri" : "Parol xato");

let son = 5;
console.log(son > 0 ? "Musbat son" : "Musbat emas");

let ball = 60;
console.log(ball >= 50 ? "O'tdingiz" : "O'tolmadingiz");

let narx = 200;
console.log(narx >= 150 ? "Qimmat" : "Arzon");

let baho = 5;
console.log(baho >= 4 ? "Yaxshi" : "Yomon");

let tezlik = 100;
console.log(tezlik >= 50 ? "Tez internet" : "Sekin internet");

let ram = 8;
console.log(ram >= 16 ? "RAM yetarli" : "RAM kam");


let ram = 8;
console.log(ram >= 16 ? "RAM yetarli" : "RAM kam");

let fps = 60;
console.log(fps >= 60 ? "O'yin ravon" : "O'yin sekin");

























    









