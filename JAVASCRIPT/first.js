// const product ={
//     name : "Ball Pen",
//     rating : 4,
//     offer : 5,
//     price : 270

// }

// const profile ={
//     username : "@Shardhakhapra",
//     isFollow : true,
//     posts : 195,
//     followers : "569k",
//     folowing : 4,
//     bio : "Apna College | Ex-/Microsoft , DRDO "
// }

// let a =5;
// let b = 2;
// console.log("a =", a ,"b =",b );
// console.log("++a =",++a);
// console.log("a-- =" , a--);
// console.log("a =",a)
// console.log("a**b =",a**b);


// const age = 21;

// if(age >21 ){
//     console.log("He can drive")
// } else if(age < 21 ){
//     console.log("He can't drive")

// } 
// else if(age ==21){
//     console.log("Hello buddy you ready")

// }
// else{
//     console.log("Curse You")
// }

// let num = prompt("Enter a number ");

// if (num %5==0){
//     console.log("it is a multiple of 5")
// }else{
//     console.log("It is not a multiple of 5")
// }

// let grade = prompt("Enter a number ");

// if ( grade >= 90 && grade <= 100){
//     console.log("A")
// }else if (grade>= 70 && grade<= 89){
//     console.log("B")
// }else if (grade>= 60 && grade<=69){
//     console.log("C")
// }else if (grade>=50 && grade<=59){
//     console.log("D")
// }else{
//     console.log("F")
// }

// for ( let i = 1 ; i <= 10; i++ ){
//     console.log("Aviansh Sharma");
// }
// console.log(" Loops ends ")

// let num = prompt("Enter a number ")
// sum = 0
// for( let i = 1 ; i<= num ; i++){
//     sum += i
// }
// console.log(" Total Sum is :",sum);

// let i = 1;
// while (i<=10){
//     console.log("Avi");
//     i++
// }

// let i =10
// do{
//     console.log("i=",i);
//     i++;
// } while(i<=5);

// let str = "Aviansh Sharma";
// let size = 0;
// for( let val of str){
//     console.log("str =",val);
//     size++
// }
// console.log("string Size :" ,size)

// let student ={
//     name : "avinash",
//     roll_n0 : "24BCSE005",
//     cgpa : 9.18,
//     isPass : true
// };
// for( let key in student){
//     console.log(key ,"=", student[key]);
// }

// for (let i = 0 ; i<=100 ;i++){
//     if (i %2!=0){
//         console.log("odd no. are : ",i)
//     }
// }

// let gamenum = 25;
// let usernum = prompt(" Enter a number ");

// while(gamenum!=usernum){
//       usernum= prompt("You guess wrong number. Guess again!!")
//  }
//    console.log("You won");


// let str = "Avinash";
// //   let new_str =str.toUpperCase();
// // let new_str = str.toLowerCase();
// // let new_str = str.trim();
// // let new_str = str.slice(0,6)
// // let new_str = str.replace("A" , "S")
// let str2 = " sharma"
// console.log(str+str2);

// const user = prompt("Enter a name ");
// const size = user.length
// const userName = '@' + user + size;
// console.log(userName);

// let arr = ["Thor" ,"Iron man", "Antman","Hulk","Hawkeye"];
// for(let idx = 0 ; idx < arr.length;idx++){
//     console.log(arr[idx]);
// }

// let cities = ["Ludhiana", "up", "Bihar","delhi","haryana"]
// for (let city of cities){
//     console.log(city.toUpperCase());
// }

// let marks = [85,97,44,37,76,60];
// let sum = 0;
// for (let i= 0 ;i < marks.length; i++){
//     sum += marks[i];
// }
// console.log("Avarage Marks is :",sum / marks.length);

// let items = [250,600,300,900,50];
//  console.log("Before Applying offer",items);
// for(let i = 0 ; i < items.length ; i++){
//     let offer = items[i] / 10;
//     items[i] = items[i]-offer;
// }
// console.log("After Applying offer", items);

// let num = prompt("Enter a Number");
// for (let i = 0; i<=10;i++){
//     console.log(num,"X",i,"=",i*num)
// }

// let sum = 0;
// let marks = [85,97,44,37,76,60];
// for (let i = 0; i<marks.length;i++){
//     sum += marks[i];
// }
// let avg = sum / marks.length;
// console.log("Avg is :",avg);
    
// let item = [250,645,300,900,50];
// console.log("Before Applying Offer",item);
// for(let i = 0;i<item.length;i++){
// let offer_item = item[i] / 10;
// item[i] = item[i]-offer_item;
// }

// console.log("After Applying Offer",item);

// let arr = ["Avinash","Sachin","Priyanshu","Nitish","Amarjit"];
// console.log(arr);
// let narr = arr.pop()
// console.log(arr)
// console.log("Deleted Element is :",narr)

// let arr = [55,33,77,99,77,54];
// console.log(arr.toString());

// let company = ["boomberg", "microsoft", "uber","IBM","Netflix","Google"];
// let ncompany = company.shift();
// console.log(company);
// console.log(ncompany);
// let ncompany = company.splice(2,1,"Ola");
// console.log(company);
// company.push("Amazon");
// console.log(company);

// function calculate (a,b){
//    let sum = a + b;
//    console.log(sum)
// }

// calculate(5,8);
// calculate(5,5);
// calculate(121,892);

// const sum = (a,b)=>{
//     console.log(a+b);
// }
// sum(3,7);

// const mul = (a,b) =>{
//     console.log(a*b);
// }
// mul(3,4);
// let display = document.getElementById("display");

// function appendValue(value){
// display.value += value;
// }

// function clearDisplay(){
// display.value = "";
// }

// function deleteLast(){
// display.value = display.value.slice(0,-1);
// }

// function calculate(){
// display.value = eval(display.value);
// }

// function countvowels (str){
//     let count = 0;
//     str = str.toLowerCase();
//     for (let i = 0; i <str.length ; i++){
//         if(str[i] ==="a" || str[i] ==="e" || str[i] ==="i" || str[i] ==="o" || str[i] ==="u"){
//             count++;
//         }
//     } console.log(count);
// }

// countvowels("Avinash");
// countvowels("Apnacollege");
// let vowel = (str) =>{
//     let count = 0;
//     str = str.toLowerCase();
//     for (let val of str){
//         if (val ==="a" || val ==="i" || val ==="e" || val ==="o" || val ==="u"){
//             count++;
//         }
//     } console.log(count);

// }

// vowel("avinash")

// const str = ["Avi", "Sachin","Priyanshu","amarjit","nitish"];

// str.forEach (function myfun(val,idx,str){
//     console.log(val,idx,str);
// });


// const arr = [1,2,3,4,5,6,7];

// arr.forEach((val,idx,arr)  => {
//     console.log(val,idx,arr);
    
// });

// const arr = [2,4,6,8,10];

// arr.forEach(val => {
//     val = val*val;
//     console.log(val);
// });

// let arr = [ 2,4,6,8,10];
// let newArr = arr.map((val) =>{
//     return val*val;
// })
// console.log(newArr);

// let arr = [1,2,3,4,5,6,7,8,9,10];

// let newArr = arr.filter((val) =>{
//     return val %2===0;
// })
// console.log(newArr);

// let arr = [1,2,3,4,5];
// let newArr = arr.reduce((pre , curr )=>{
//     return pre + curr;
// })
// console.log("Total Sum is :",newArr);

// let arr = [88,91,95,78,97,54,99,90];

// let newArr = arr.filter((val)=>{
//     return val >= 90;
// })

// console.log(newArr);

let userNum = prompt("Enter a Number");
let arr = [];
for (let i = 1; i<=userNum; i++){
    arr[i-1] = i;
}
console.log(arr);

let newSum = arr.reduce((pre,curr)=>{
    return pre +  curr  ;
},0)

console.log("Total Sum is : ",newSum);

let newPro = arr.reduce((rec , cur )=>{
    return rec * cur;
},1)

console.log("Factorial is :",newPro);