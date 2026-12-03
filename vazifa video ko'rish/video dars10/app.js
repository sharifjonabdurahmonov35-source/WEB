// Type conversion (ma'lumot turini o'zgartirish) - bir turdagi qiymatni boshqa turga aylantirishga aytiladi.

//Number primitive o'rab turuvcho obyektidan foydalanib, berilgan ma'lumot turlarini son ko'rinishiga o'tkazish imkoniyati mavjud. Undan tashqari parseint(), yoki parsefloat() funksiyalaridan foydalanib ham son ko'rinishiga o'tkazish mumkin.




const age "27":
const amount "123.45";
console.log (Number(age)); // 27
console.log(parseInt(age)); // 123 (butun son)
console.log(parseFloat(amount)); // 123.45 (o'nlik son)


// Agar berilgan ma'lumot son ko'rinishiga o'tkazishni imkoni bo'lmas, NaN maxsus qiymati yuzaga keladi.


const name "Ulugbek";
console.log (Number(name)); // NaN
console.log(parseInt(name)); // NaN
console.log(parseFloat(name)); // NoN





const amount= "123.45":
console.log(Number(age));
console.log(parseInt(age));
console.log(parseFloat(age));


console.log(Number(amount));
console.log(parseInt(amount));
console.log(parseFloat(amount));





//String primitiv o'rab turuvchi obyektidan foydalanib, berilgan ma'lumot turini matn ko'rinishiga o'tkazish imkoniyati mavjud. Undan tashqari.toString() metodidan foydalanib ham matn ko'rinishga o'tkazish mumkin.

const age = 27;
console.log(String(age));
console.log(age.tostring);

