//Javascriptd-da sikllar (loops) bir xil kod blokni bir necha marta takrorlash uchun ishlatiladi. Bu dasturlashda takrorlanishlarni oldini olish va kodni qisqartirishga yordam beradi.




//

// 1. for sikli
// for sikli takrorlash soni aniq ma'lum bo'lgan hollarda eng ko'p ishlatiladigan sikl turidir.
// izoh: Qavs ichida uchta qism bo'ladi:
//Ozgaruvchi elon qilish (masalan, let i = 0 - sikldan oldin bir marta ishlaydi).
//Shart (masalan, i < 5 - har safar sikl boshida tekshiriladi, agar true bo'lsa, sikl davom etadi).
// Qadam (masalan, i++ - sikl tanasi bajarib bo'lingandan keyin har safar bajariladi).

    for(let incres = 0; incres < 20; incres++){
        console.log(incres);
        
    }

    for(let i = 0; i <= 20; i += 2){
        console.log(i);
        
    }

    console.log('===========');


    for(let a = 20; a >= 1; a--){
        console.log(a);
        
    }

    let fuu = 1

    while (fuu <= 20) {
        console.log(fuu);
        fuu++
        
        
    }
    console.log('__________');

    let hero = 0
     
    while (hero <= 50) {
        console.log(hero);
        hero += 2
        
        
    }

    console.log('____________');
    
    let gg = 50

    while (gg >= 0) {
        console.log(gg);
        gg--
        
        
    }


    console.log('__________');


    let y = 0

    do{
        console.log(y);
        y++        
    } while (y <= 20) 
        
    
        console.log('____________');


        let juft = 0

        do {
            console.log(juft);
            juft += 2

            
        }
        

    





















//Loop - dasturlashda biror kodni qayta-qayta takrorlash uchun ishlatiladigan mexanizm.

// For - oddiy takrorlash sikli.
//For of - massiv yoki matndagi elementlarni takrorlash.
//For in - obyekt xususiyatlarini takrorlash.
//While - shart rost bo'lguncha takrorlash.
//Do while - avval kodni bajarib, keyin shartni tekshirish.















//Javascriptd-da sikllar (loops) bir xil kod blokni bir necha marta takrorlash uchun ishlatiladi. Bu dasturlashda takrorlanishlarni oldini olish va kodni qisqartirishga yordam beradi.



// 1. for sikli
// for sikli takrorlash soni aniq ma'lum bo'lgan hollarda eng ko'p ishlatiladigan sikl turidir.
// izoh: Qavs ichida uchta qism bo'ladi:
//Ozgaruvchi elon qilish (masalan, let i = 0 - sikldan oldin bir marta ishlaydi).
//Shart (masalan, i < 5 - har safar sikl boshida tekshiriladi, agar true bo'lsa, sikl davom etadi).
// Qadam (masalan, i++ - sikl tanasi bajarib bo'lingandan keyin har safar bajariladi).

//  2.while
//Izoh: Avval shart tekshiriladi. Agar shart true bo'lsa, sikl tanisidagi kod ishlaydigan sikl.
// Izoh: Avval tekshiriladi. Agar shart true bo'lsa, sikl tanasidagi kod ishlaydi. Shart yolg'on(false) bo'lib qolsa, sikl to'xtaydi. Agar shartni o'zgartirishni unutib qo'ysangiz, sikl cheksiz (infinite) ishlab ketish mumkin.

// 3. do...while sikli
// While sikiliga o'xshaydi, lekin bitta muhim farq bor.
// Izoh: Bu sikl shartni tekshirmasdan turib, kamida bir marta o'z ichidagi kodni bajaradi. Shundan keyingi oxirida shartni tekshiradi. Shart to'gri bo'lsa, davom etadi, noto'g'ri bo'lsa to'xtaydi.


// 4. for... of sikli
//Massivlar (arrays) va boshqa iteratsiya qilinadigan obyektlarning qiymatlarini birma-bir olish uchun ishlatiladi (ES6 da qo'shilgan).
//Izoh:Massiv elementlarni ustida aylanib chiqishni juda osson va tushunarli qiladi. Indekslar bilan ovora bo'lish shart emas


//5. for...in sikli
// Obyektlarning kalitlarini (keys) yoki massiv indekslarni olish uchun ishlatiladi.
// Izoh: Odattda obyektning xususiyatlari (Properties) bo'ylab yurish uchun ishlatiladi.  Massivlar uchun for...of afzalroq, lekin obyektlar uchum for...in juda qulay. 



































