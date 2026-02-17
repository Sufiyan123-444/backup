function countvowels(str) {
    let count = 0;
    for (let char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }

    // console.log(count);
    return count;
}

const countvow = (str) => {

    let count = 0;
    for (let char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }

    return count;
}
// wht do use for foreach because it's provide all elemnt to take a one work that's is called foreach method
// foreach that's mean call back funtion 

let arr = [10, 20, 30];
arr.forEach(function myfunction(val) {
    console.log(val);
});

// this is also same method both are same
let ary = ["mumbai", "chennai", "vellor",];
ary.forEach((val, idx, ary) => {
    console.log(val.toUpperCase(), idx, ary);
});

//this is a one pratice question for javascript this is question for square method for ecah value it will be using foreach

let num = [2, 3, 4, 5];
let calsquare = (num) => {
    console.log(num * num);
};
// num.forEach((num) => {
//     console.log(num * num);// anothe method for square num**2
// });
num.forEach(calsquare);

// the amother is MAP it's mean creathih new array
let nums = [2, 3, 4, 5];
//  num.map((val)=>{
//     console.log(val);

//  });
// if you have new array than you will be below program 
let newArr = num.map((val) => {
    return val * 2;
});
console.log(newArr);

//another topic is filter it's mean indexs value filter the if true value than will be filter anothe none

let ar = [1, 2, 3, 4, , 5, 6, 7, 8, 9,];
let newarr = ar.filter((val) => {
    return val % 2 === 0;//if i use odd value to fix the val % 2!==0 it will be provides odd
});
console.log(newarr);
//reduce mean sum calculate in this program

let a = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const output = a.reduce((res, curr) => {
    return res + curr;
});
console.log(output);
//practice question 
let n = prompt("enter the number");
arr = [];
for (let i = 1; i <= n; i++) {
    arr[i - 1] = i;
}
console.log(arr);

let sum = arr.reduce((res, curr) => {
    return res + curr;
});
console.log("sum",sum);
// this is used to total number calculate in user if i write a 5 than it will be calculate 15 total number

let factorial = arr.reduce((res, curr) => {
    return res * curr;
});
console.log("factorial", factorial);