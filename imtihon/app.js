let Creat ='Open world'
console.log(Creat);
let Creatb ='7:00,19:00'
console.log(Creatb);

const week = "There are 7 days in a week"
console.log(week);






let ms = 2009 < 2005
console.log(ms);
console.log(typeof ms);

function fuu() {
    return 'Bugun', 12, true, 'hello',2
}
console.log(fuu());
console.log(typeof fuu());





let newgallaktik = 99999999
console.log(newgallaktik);
console.log(typeof newgallaktik);

let fixel = 129848939
console.log(fixel);
console.log(typeof fixel);





let namet7uilop = "Abdurahmon";
let ager6yu7 = 18;

let text = `Mening ismim ${name}, yoshim ${age} da.`;

console.log(text);



let id = Symbol("userId");

let user = {
    name: "Ibrohim",
    [id]: 101
};

console.log(user.name);
console.log(user[id]);





let ag = Symbol("id");
let bbb = Symbol("id");

console.log(a === b);



let name;
console.log(name);
console.log(typeof name);

let agert = null;
console.log(agert);
console.log(typeof agert);



console.log(5 === "5");
console.log(10 === 10);
console.log(5 === 6);

console.log(5 == "5");
console.log(10 == "10");
console.log(5 == 6);



let abg = "15";
let bgb = 5;
let chb = 3;
let dbg = 10;

console.log(a + b - c + d);


let x = "20";
let y = 10;
let z = 5;
let k = 2;

console.log(x + y - z * k);






let yoshrt = 20;
if (yoshrt >= 18) { console.log("Katta"); }
else { console.log("Kichik"); }



let ball = 75;
if (ball >= 60) { console.log("O'tdi"); }
else { console.log("Yiqildi"); }










let yoshl = 16;
let holat = yosh >= 18 ? "Katta" : "Kichik";
console.log(holat);


let sonb = 10;
let natijab = sonb > 0 ? "Musbat" : "Manfiy";
console.log(natijab);





let ab = 5;
let natij = a > 10 ? a : 10;
console.log(natija);


let afb = 15;
let natija = a > 10 ? a : 10;
console.log(natija);





let ae = 20;
if (age >= 18) { console.log("Kattalar"); }
else { console.log("Kichiklar"); }

let age = 15;
if (age >= 18) { console.log("Ruxsat"); }
else { console.log("Ruxsat yo'q"); }







let so = 5;
if (son > 0) { console.log("Musbat"); }
else { console.log("Musbat emas"); }

let b = 0;
if (a === 0) { console.log("Nol"); }
else { console.log("Nol emas"); }











let kub = 3;
switch(kun) { case 3: console.log("Chorshanba"); break; }

let day = "Mon";
switch(day) { case "Mon": console.log("Dushanba"); break; }






let son = 10;
if (son > 5) console.log("Katta");
else console.log("Kichik");

let yosh = 16;
if (yosh >= 18) console.log("Ruxsat");
else console.log("Ruxsat yo'q");






let kun = 1;
switch(kun) { case 1: console.log("Dushanba"); break; }

let oy = 2;
switch(oy) { case 2: console.log("Fevral"); break; }







for(let i=1; i<=5; i++) {
if(i===3) break;
console.log(i); }

for(let i=1; i<=10; i++) {
if(i===5) break;
console.log(i); }






console.log(Boolean(false));
console.log(Boolean(undefined));
console.log(Boolean(NaN));


console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));








for(let i=1; i<=10; i++) {
console.log(i);
}

for(let i=2; i<=20; i+=2) {
console.log(i);
}







for(let i=1; i<=5; i++) {
if(i===3) break;
console.log(i); }

for(let i=1; i<=5; i++) {
if(i===3) continue;
console.log(i); }






let i=1;
while(i<=5) { console.log(i);
i++; }

let a=1;
do { console.log(a);
a++; } while(a<=5);






function salom() {
console.log("Salom");
}

const salom = () => {
console.log("Salom");
};






let ism = "Ali";
function test() { console.log(ism); }
test();

function test() {
let yosh = 18;
console.log(yosh); }







function test() {
let son = 10;
return () => console.log(son); }

function salom() {
let ism = "Ali";
return function() { console.log(ism); }; }










function yigindi(a,b) {
console.log(a+b); }
yigindi(5,10);

function salom(ism) {
console.log("Salom "+ism); }
salom("Ali");