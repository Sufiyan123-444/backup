// let gameNum = 25;
// let userNum = prompt("guess the game number :");

// while (userNum != gameNum) {
//    userNum = prompt("WORNG guess the game number :");
// }

// console.log("Congraulations, you entered the right number");
// let str ="sufiyan college";
// let str1 ='apna university';
// console.log(str[1]);

//templete literals
// let obj = {
//     items: "pen",
//     price: 20,
// }
// let output = ` the cost of ${obj.items} is ${obj.price} rupees`;
// console.log(output)

// it use to like a create a email format
// let fullName = prompt("Enter your full name");
// let username ="@" + fullName + fullName.length;
// console.log(username);

// arrays
// let marks = [90, 80,45, 68];
// console.log(marks);
// console.log(marks.length);

// let sufi = [" sufi", "azhan", "motha", "maaz", "zabi"];
// for (let i = 0; i < sufi.length; i++) {
//     console.log(sufi[i]);
// }

// for( let hero of sufi){
//     console.log(hero);
// }

// let city = ["ambur", "pernambut", "vellor", "chennai","vaniyambadi"];
//  for( let town of city){
//     console.log(town);
//  }

// this is a practice question for calculate all number in a arrays list
// let marks = [98, 78, 67, 56, 86];

// let sum = 0;
// for (let i of marks) {
//     sum += i;
// }
// let avg = sum / marks.length;
// console.log(` the avg of marks is = ${avg}`);

// this practice question using is for discount for the product 

// let items = [250, 645, 300, 900, 50];

// let i = 0;
// for (let val of items) {

//     let offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log(`value after offer = ${items[i]}`);
//     i++;
// }
//both are same in i write in below the for loop
// for (let i = 0; i < items.length; i++) {
//     let offer = items[i] / 10;
//     items[i] -= offer;
// }
// console.log(items);

//splice it's mean to add , remove and new element

// let num = [10, 20, 30, 40 ,50, 60 ,70];
// num.splice(2,2,90,80);
// console.log(num);


let company = [" microsoft", "uber", "google", "IBM", "netflix"];
// company.shift(1);
// company.splice(1,1,"ola");
company.push("amazon");
console.log(company);