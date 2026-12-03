//Data type => 2 xil bo'ladi => primitive => non-primitive
// primitive => string, number, boolean, undifinet, null, bigint, symbol.
// non-primitive => Function,     obj,     array

let str = "Hellow string"
console.log(str);
console.log(typeof str);


let num = 2131234123
console.log(num);
console.log(typeof num);


let bool = 5 > 7
console.log(bool);
console.log(typeof bool);

let undf;
console.log(undf);
console.log(typeof undf);

let nulll = null
console.log(nulll);
console.log(typeof nulll);

let big = 2342423
console.log(big);
console.log(typeof big);



let symbl = Symbol()
console.log(symbl); 

// non-primitive
let obj = {
    Name: 'Sharifjon',
    Age: 27,
    Wife:undefined,
    towWife: null,
    car: true,

}


console.log(obj);
console.log(typeof obj);

let arrObj = ['Xusan', 'Solijanov', 16, true, undefined, null]
console.log(arrObj);
console.log(typeof arrObj);



function fuu() {
    return 'salom', 12, true, 'hello',2
}
console.log(fuu());
console.log(typeof fuu());






 

























