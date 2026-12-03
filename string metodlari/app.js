// 1. `Length` *xususiyatlari* - Matn uzunligini (nechta belgi borligini)qaytaradi.
    let say = "hello dunyo"
    console.log(say.length);



const uzunlig = "balandlik va uzunlik"
console.log(uzunlig.length)


var kenglik = "kvadratni kengligi"
console.log(kenglik.length);

let oshxonabuyumlar = "pichoq ish stoli idishlar "
console.log(oshxonabuyumlar.length);

let noutbooklar = "acer, surface, rog, Hp,"
console.log(noutbooklar.length);

const yirikdavlatlar = "Rassia, Xitoy, Amerika"
console.log(yirikdavlatlar.length);

        
//2. `toUpperCase()` — Barcha harflarni KATTA harfga o'tkazadi.
let hii = 'assalomu aleykum'
console.log(hii.toUpperCase());

let surename = 'abdurahmonov'
console.log(surename.toUpperCase());

let firstname = 'sharifjon'
console.log(firstname.toUpperCase());

let davlat = 'uzbekistan'
console.log(davlat.toUpperCase());

let tuman = 'kasansay'
console.log(tuman.toUpperCase());




//3. `toLowerCase()` — Barcha harflarni kichik harfga o'tkazadi.
console.log(hii.toLowerCase());

const pixel = 'ULTRA'
console.log(pixel.toLowerCase());

var width = 'KENGLIK BILAN BARROVAR'
console.log(width.toLowerCase());

var high = 'UZUNLIK BILAN BARROVAR'
console.log(high.toLowerCase());

let gtapersonaj = 'TREVORMAIKLFRANKLIN'
console.log(gtapersonaj.toLowerCase());




//4. `trim()` — Matnning boshi va oxiridagi bo'sh joylarni (probel, tab, enter) olib tashlaydi.
let space = 'hello dunyo'
console.log(space.trim());

let cantainer = '                                           boshlangichtugash                            '
console.log(cantainer.trim());

const border = '                    box'
console.log(border.trim());

let yirikbaliq = 'kokkit                       '
console.log(yirikbaliq.trim());


var til = 'english        '
console.log(til.trim());


//5. `Trim start`- faqat matinning boshidagi bo'sh joylarni (probel , tab, enter) olib tashlaydi. 
let spaceone = '           hello sharifjon'
console.log(spaceone.trimStart());

const plane = '    Airplane'
console.log(plane.trimStart());

let one = '     hello'
console.log(one.trimStart());

let two = '       Sharifjon'
console.log(two.trimStart());

let three = '    JavaScript'
console.log(three.trimStart());

let four = '         Uzbekistan'
console.log(four.trimStart());

let five = '      Welcome'
console.log(five.trimStart());


//6. `Trim end `- faqat matn oxiridagi bo'sh joylarni  olib tashlaydi.
let spacetwo = 'hello gg'
console.log(spacetwo.trimEnd());

let car = 'Mercedes       '
console.log(car.trimEnd());

let animal = 'Quyon    '
console.log(animal.trimEnd());

let country = 'Germany          '
console.log(country.trimEnd());

let fruit = 'tarvuz    '
console.log(fruit.trimEnd());

let browser = 'Chrome       '
console.log(browser.trimEnd());



//7. `Includes(searchValue,position)`- Matin ichida so'ralgan qisim bor yoki yo'qligini tekshiradi (true/false).
let hero = 'husan'
console.log(hero.includes('hu', 0));

let vehicle = 'Mercedes Benz'
console.log(vehicle.includes('Benz'));

let graphics = 'Nvidia Geforce'
console.log(graphics.includes('Geforce'));

let city = 'Tashkent City'
console.log(city.includes('City'));

let game = 'Football Game'
console.log(game.includes('Game'));

let editor = 'Visual Studio Code'
console.log(editor.includes('Studio'));


//8. 'StartWith (searchValue,position)' - Matin ko'rsatilgan so'z/belgi bilan boshlanishini tekshiradi (true/false).
let fuu = '998 93 116 5770'
console.log(fuu.startsWith("998"));

let brand = 'Mercedes Benz'
console.log(brand.startsWith('Mercedes'));

let gpu = 'Nvidia Geforce'
console.log(gpu.startsWith('Nvidia'));

let capital = 'Tashkent City'
console.log(capital.startsWith('Tashkent'));

let match = 'Football Game'
console.log(match.startsWith('Foot'));

let program = 'Visual Studio Code'
console.log(program.startsWith('Visual'));



//9. `endsWith(searchValue,langth)` - Matin ko'rsatilgan so'z/belgi bilan tugashini tekshiradi (true/false).
console.log(fuu.endsWith('70'));

let machine = 'Mercedes Benz'
console.log(machine.endsWith('Benz'));

let card = 'Nvidia Geforce'
console.log(card.endsWith('Geforce'));

let place = 'Tashkent City'
console.log(place.endsWith('City'));

let competition = 'Football Game'
console.log(competition.endsWith('Game'));

let software = 'Visual Studio Code'
console.log(software.endsWith('Code'));

//10. `indexOf(searchValue,fromIndex)` - Matin ichida so'ralgan qisimning birinchi uchrashuvini topadi va uning indeksini qaytaradi  
// (topilmasa `-1`)

let num = '123123123'
console.log(num.indexOf('1',3));

let animalName = 'elephant'
console.log(animalName.indexOf('e'));

let reptile = 'crocodile'
console.log(reptile.indexOf('o'));

let device = 'computer'
console.log(device.indexOf('p'));

let profession = 'developer'
console.log(profession.indexOf('e'));

let network = 'internet'
console.log(network.indexOf('t'));

//11. `lastIndexOf(searchValue,fromIndex)` - Qidirilayotgan matn oxirgi marta uchrashgan indeksini qaytaradi        (topilmasa `-1`).

let number = 'pjavascript'
console.log(number.lastIndexOf('p'));
console.log(number.indexOf('p'));


let bird = 'eagle'
console.log(bird.lastIndexOf('e'));

let flower = 'sunflower'
console.log(flower.lastIndexOf('o'));

let keyboard = 'mechanical'
console.log(keyboard.lastIndexOf('a'));

let language = 'javascript'
console.log(language.lastIndexOf('a'));

let television = 'television'
console.log(television.lastIndexOf('i'));


//12. `slice (start,end)` - Matinning start dan end gacha bo'lgan qisimni kesib oladi (manfiy indekslarni ham qabul qiladi)
let text ='uzbeksitan'
console.log(text.slice(2,5));

let animalType = 'elephant'
console.log(animalType.slice(1, 5));

let dinosaur = 'crocodile'
console.log(dinosaur.slice(2, 6));

let computerName = 'computer'
console.log(computerName.slice(0, 4));

let worker = 'developer'
console.log(worker.slice(3, 8));

let connection = 'internet'
console.log(connection.slice(-4));


//13. `substring (start,end)` - slice ga o'xshab matnni kesib oladi, lekin manfiy indekslarni ham qabul qiladi
let textOne = 'uzbekistan'
console.log(textOne.substring(2,5));

let flowerName = 'tulip'
console.log(flowerName.substring(1, 4));

let countryName = 'Argentina'
console.log(countryName.substring(2, 6));

let professionName = 'architect'
console.log(professionName.substring(0, 5));

let planet = 'Jupiter'
console.log(planet.substring(2, 5));

let ocean = 'Atlantic'
console.log(ocean.substring(3, 7));


//14. `Split(separator,limit)` - Matinni ko'rsatilgan ajratuvchi (`eparator`) bo'yicha bo'lib, massiv (array) ga aylantiradi.
let gg = 'salom hello'
console.log(gg.split());

let cars = 'BMW,Audi,Toyota'
console.log(cars.split(','));

let weekdays = 'Monday Tuesday Wednesday'
console.log(weekdays.split(' '));

let date = '2026/11/24'
console.log(date.split('/'));

let pets = 'cat-dog-rabbit'
console.log(pets.split('-'));

let alphabet = 'abcdef'
console.log(alphabet.split(''));


//15. `replace(searchValue, newValue)` - Matinda birinchi uchragan mos qismini yangisiga almashtiradi.
let cheng = 'salom world salom'
console.log(cheng.replace('salom' , 'hello'));


let vehicleName = 'I love BMW'
console.log(vehicleName.replace('BMW', 'Audi'));

let mobile = 'My phone is Samsung'
console.log(mobile.replace('Samsung', 'iPhone'));

let weekday = 'Today is Monday'
console.log(weekday.replace('Monday', 'Friday'));

let activity = 'I play football'
console.log(activity.replace('football', 'tennis'));

let sky = 'The sky is black'
console.log(sky.replace('black', 'blue'));

//16 `replaceAll(searchValue, newValue)` - Matinda uchragan barcha  mos qismini yangisiga almashtiradi.
console.log(cheng.replaceAll('salom' , 'hello'));


let carNames = 'BMW BMW BMW'
console.log(carNames.replaceAll('BMW', 'Audi'));

let animals = 'cat cat cat'
console.log(animals.replaceAll('cat', 'dog'));

let colors = 'red red red'
console.log(colors.replaceAll('red', 'white'));

let days = 'Monday Monday'
console.log(days.replaceAll('Monday', 'Sunday'));

let years = '2026 2026 2026'
console.log(years.replaceAll('2026', '2027'));

//17. `charAt(index)` - Matn ichidagi ko'rsatilgan indeksdagi belgini qaytaradi.
let char = 'salom dunyo hello'
console.log(char.charAt(4));
console.log(char.charAt(5));
console.log(char.charAt(8));
console.log(char.charAt(6,8));//error
console.log(char.charAt(-14));




let elephant = 'elephant'
console.log(elephant.charAt(2));

let crocodile = 'crocodile'
console.log(crocodile.charAt(4));

let calculator = 'calculator'
console.log(calculator.charAt(6));

let engineer = 'engineer'
console.log(engineer.charAt(3));

let internetName = 'internet'
console.log(internetName.charAt(5));


//18. `at(index)` - Matn ichidagi ko'rsatilgan indeksdagi belgini qaytaradi(manfiy son bersa oxirida sanaydi).
console.log(char.at(-13));
console.log(char.at(-2));
console.log(char.at(4));


let tiger = 'tiger'
console.log(tiger.at(-1));

let giraffe = 'giraffe'
console.log(giraffe.at(-3));

let keyboardName = 'keyboard'
console.log(keyboardName.at(-2));

let airplane = 'airplane'
console.log(airplane.at(-4));

let smartphone = 'smartphone'
console.log(smartphone.at(3));


//19. `padStart(targetLength, padString)` - Matin uzunligi tragetLength ga yetguncha boshidan ko'rsatilgan belgi bilan to'ldiradi.
let clock = '5:15'
console.log(clock.padStart(5, '0'));
let ism = 'husan'
console.log(ism.padStart(10, 'hasan'));


let numberOne = '7'
console.log(numberOne.padStart(4, '0'));

let numberTwo = '45'
console.log(numberTwo.padStart(6, '*'));

let animalWord = 'cat'
console.log(animalWord.padStart(8, '-'));

let shortName = 'JS'
console.log(shortName.padStart(5, '#'));

let account = '999'
console.log(account.padStart(7, '0'));



//20. `repeat (count)` - Matinni ko'rsatilgan count marta takrorlab yangi matn hosil qiladi.
let takrorlash = 'sharifjon'
console.log(takrorlash.repeat(100));


let carBrand = 'BMW '
console.log(carBrand.repeat(4));

let petName = 'cat '
console.log(petName.repeat(6));

let coding = 'Python '
console.log(coding.repeat(3));

let entertainment = 'Game '
console.log(entertainment.repeat(5));

let job = 'Developer '
console.log(job.repeat(2));

















//1. `Length` *xususiyatlari* - Matn uzunligini (nechta belgi borligini)qaytaradi.


//2. `toUpperCase()` — Barcha harflarni KATTA harfga o'tkazadi.


//3. `toLowerCase()` — Barcha harflarni kichik harfga o'tkazadi.


//4. `trim()` — Matnning boshi va oxiridagi bo'sh joylarni (probel, tab, enter) olib tashlaydi.


//5. `Trim start`- faqat matinning boshidagi bo'sh joylarni (probel , tab, enter) olib tashlaydi. 


//6. `Trim end `- faqat matn oxiridagi bo'sh joylarni  olib tashlaydi.


//7. `Includes(searchValue,position)`- Matin ichida so'ralgan qisim bor yoki yo'qligini tekshiradi (true/false).



//8. 'StartWith (searchValue,position)' - Matin ko'rsatilgan so'z/belgi bilan boshlanishini tekshiradi (true/false).



//9. `endsWith(searchValue,langth)` - Matin ko'rsatilgan so'z/belgi bilan tugashini tekshiradi (true/false).


//10. `indexOf(searchValue,fromIndex)` - Matin ichida so'ralgan qisimning birinchi uchrashuvini topadi va uning indeksini qaytaradi 


//11. `lastIndexOf(searchValue,fromIndex)` - Qidirilayotgan matn oxirgi marta uchrashgan indeksini qaytaradi   (topilmasa `-1`). 


//12. `slice (start,end)` - Matinning start dan end gacha bo'lgan qisimni kesib oladi (manfiy indekslarni ham qabul qiladi)


//13. `substring (start,end)` - slice ga o'xshab matnni kesib oladi, lekin manfiy indekslarni ham qabul qiladi


//14. `Split(separator,limit)` - Matinni ko'rsatilgan ajratuvchi (`eparator`) bo'yicha bo'lib, massiv (array) ga aylantiradi.


//15. `replace(searchValue, newValue)` - Matinda birinchi uchragan mos qismini yangisiga almashtiradi.


//16 `replaceAll(searchValue, newValue)` - Matinda uchragan barcha  mos qismini yangisiga almashtiradi.


//17. `charAt(index)` - Matn ichidagi ko'rsatilgan indeksdagi belgini qaytaradi.


//18. `at(index)` - Matn ichidagi ko'rsatilgan indeksdagi belgini qaytaradi(manfiy son bersa oxirida sanaydi).


//19. `padStart(targetLength, padString)` - Matin uzunligi tragetLength ga yetguncha boshidan ko'rsatilgan belgi bilan to'ldiradi.


//20. `repeat (count)` - Matinni ko'rsatilgan count marta takrorlab yangi matn hosil qiladi.





