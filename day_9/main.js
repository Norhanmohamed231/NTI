let fruits = ['orange',1,2,3,4,'apple','banana','kiwi','mango'];

// for(let i=0 ; i<fruits.length ; i++){
//     console.log(`${i+1} ${fruits[i]}`)
// }

// for(let i=0;i<10;i++){
//     if(i==5){
//         continue;
        
//     }
//     console.log(i)
// }



// for(let j=0;j<fruits.length;j++){
//     if(isNaN(fruits[j])){
//         console.log(fruits[j])
//     }
// }

// console.log('===================')

// for (let j = 0; j < fruits.length; j++) {
   
//     if (j === 0) {
//         console.log(fruits[j]);
//         continue; 
//     }

    
//     if (j === fruits.length - 1) {
//         console.log(fruits[j]);
//         break; 
//     }
// }



// for(let i=0;i<=12;i++){
//     for (let j = 1; j <=12; j++) {

//         if(j==5 || i==5){
//             continue;
//         }

//          console.log(`${i} * ${j} = ${i*j}`);

//     }
// }



// let number = prompt('Enter number between 10 and 50')

// while(number>50 || number<10){
//     prompt('Error')
// }
//  prompt(`number is ${number}`)


// function getValue(fname,age) {
//     console.log(`your name is ${fname} and your age is ${age}`)
    
// }

// getValue(prompt('what is your name').toUpperCase().trim(),prompt('what is your age'))


// function sum(...num){
//     let sum1=0;
//     for(let i=0;i<num.length;i++){
//         sum1 +=num[i];
//     }
//     return sum1
// }
// console.log(sum(1,4,6))



// function calc(num1,num2,para){
//      num1 = Number(num1)
//      num2 = Number(num2)
//     switch(para){
//         case "+" :return console.log(`${num1}+${num2} = ${num1+num2}`);
       
//         case "*" :return console.log(`${num1}*${num2}= ${num1*num2}`);
        
//         case "/" :return console.log(`${num1}/${num2}= ${num1/num2}`);
        
//         default:
//             return 'invalid';
//     }

    
// }
// // console.log(calc(2,3,'*'))

// let result = calc(
//     prompt("Enter number 1:"),
//     prompt("Enter number 2:"),
//     prompt("Enter operation (+, *, /):")
// );

// console.log(result);


let str = [1, -1, -2, 5];

let newstr = str.map((ele) => {
    return -ele;   
}).join(',');

console.log(newstr); 









