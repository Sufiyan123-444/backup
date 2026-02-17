// function hello () {
//     console.log("hello");
// }
//  setTimeout(hello,3000);//timeout //3000s mean 3s
//upper is one method
//this is another method
// setTimeout(() => {
//     console.log("hey! sufiyan ");

// }, 4000);



//promises
// const getPromise = () => {
//     return new promise((resolve, reject) => {
//         console.log("I am a promise");
//         reject("error");
//     });
// };

// let promise = getPromise();
// promise.then((res) =>{
//     console.log("promise fulfilled", res);
// });

// promise.catch((err) =>{
//     console.log("rejected",err);
// });
// let promise = new promise((resolve, reject) => {
//     console.log("I am a promise");
//     reject("something error");
// });

// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeOut(() => {
//             // console.log("Data", dataId);
//             reject("error");
//             if (getNextData) {
//                 getNextData();
//             }
//         });
//     });
//  }


// let promise = new promise((resolve,reject) =>{
//     console.log("I am a promise");

// });

// function asyncFunc() {
//     return new Promise ( (resolve,reject) =>{
//         setTimeout(()=>{
//         console.log("some data 1");
//         resolve("success");
//         },2000);
//     });
// }
// console.log("getting data1");
// let p1 = asyncFunc();
// p1.then((res) => {
//     console.log(res);
// });

// function api() {
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("wheather data");
//             resolve(200);
//         },2000)
//     });
// }

// async function getWheatherData (){
//     await api();
//     await api();
// }// just a example 

function getData(dataId) {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("data".dataId);
            resolve("success");
        },2000);
    });
}

async function getAllData() {
    console.log("getting data1.......")
    await getData(1);
    console.log("getting data2.......")
    await getData(2);
    console.log("getting data3.......")
    await getData(3);
    console.log("getting data4.......")
    await getData(4);
    console.log("getting data5.......")
    await getData(5);
    console.log("getting data6.......")
    await getData(6);
}