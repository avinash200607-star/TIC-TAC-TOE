// let userNum = Number(prompt("Enter a Number "));
// let arr = [];
// for ( let i = 1 ; i<=userNum ; i++){
//     arr[i-1] = i;
// } 
// console.log(arr);

// const { Children } = require("react");

// let sum = arr.reduce((pre , cur) =>{
//    return pre + cur ; 
// },0);
// console.log("Total Sum is : ",sum);

// let fact = arr.reduce((pre , cur )=>{
//     return pre*cur;
// },1);

// console.log("Factorial is : ",fact);

// window.console.log("Hello World");
// window.alert("Fuck You");

// console.dir(window.document);
// console.log(document.body);

// document.body.style.backgroundColor=""

// let head = document.getElementById("heading");

// console.dir(head);

// console.log(head);

// let myclass = document.getElementsByClassName("my-class");
// console.log(myclass);
// console.dir(myclass);

// let paras = document.getElementsByTagName("p");
// console.log(paras);
// console.dir(paras);

// let firstEl = document.querySelector("p")
// console.dir(firstEl);

// let allEl = document.querySelectorAll("p")
// console.dir(allEl);

// let firstEl = document.querySelector(".my-class")
// console.dir(firstEl);

// let allEl = document.querySelectorAll(".my-class")
// console.dir(allEl);

// let firstEl = document.querySelector("#heading");
// console.dir(firstEl);

// let total = 10 + 8 + 8;
// console.log("Total price is",total,"$");

// let expense = 100 - 20 - 50 + 200;
// console.log("Total",expense);

// let bill = 10 + 8 * 3 + 5;
// console.log("Total cost ", bill);

// let firstEl = document.querySelector("#btn");
// console.dir(firstEl);


// console.dir(document.body.firstChild);

// document.querySelector("div").children;

// const p01 = document.getElementById("para-01");
// console.log(p01.firstChild.nodeName);

// const p01 = document.getElementById("para-01");
// console.log(p01.lastChild.nodeName);

// First Child node eg

// const p01 = document.querySelector(".para-01");
// console.dir(p01.firstChild.nodeName);


// last child node eg

// const p01 = document.querySelector(".para-01");
// console.dir(p01.lastChild.nodeName);


// child and children node eg 

// const p01 = document.querySelector(".para-01");
// console.dir(p01.children[1].nodeName);


// let div = document.querySelector(".fruit");
// console.dir(div.innerHTML);

// let div = document.querySelector(".fruit");
// console.dir(div.innerHTML = "<div> innner div </div>");


// Pratice question of DOM 

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);

// h2.innerText = h2.innerText + " From apna college";


// 2

// let divs = document.querySelectorAll(".box");
// console.log(divs);
// let idx = 1;
// for (di of divs){
    // di.innerText = "some new ${idx}";
    // idx++;
    // console.log(di.innerText);
// }

// divs[0].innerText = "Advance HTML";
// divs[1].innerText = "Advance CSS";
// divs[2].innerText = "Advance Javascripy";

// let a = document.querySelector("#p1").innerHTML = "<b>Hii</b>";
// console.log(a);


// let b = document.querySelector("#p2").innerText = "<b>Bye</b>";
// console.log(b);

// let div = document.querySelector("div");
// console.dir(div);

// let di = div.getAttribute("Class");
// console.log(di);

// console.log(div.getAttribute("class"));
// console.log(div.getAttribute("name"));


// let div = document.querySelector("div");
// console.log(div.setAttribute("class" , "bye_avi"));

// let div = document.querySelector("div");
// div.style.color ="red";
// div.style.backgroundColor = "#000";


// let div = document.querySelector("#p1");
// console.log(div.append("buddy"));


//  div = document.querySelector("#p2");
// console.log(div.prepend(" Your My"));


// let el = document.createElement("h1");

// el.innerHTML = "<i>welcome<i/>";
// document.querySelector("Body").before();

// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me";


// let div = document.querySelector("div");
// console.log(newBtn);
// div.append(newBtn);
// div.prepend(newBtn);
// div.after(newBtn);
// div.before(newBtn);
// newBtn.remove();
// newBtn.style.color = "red";
// newBtn.style.margin = "10px 20px";


// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me";


// let div = document.querySelector("body");
// div.prepend(newBtn);
// newBtn.style.color="white";
// newBtn.style.backgroundColor="red";

// let para = document.querySelector("p");
// para.getAttribute("class");
// para.setAttribute("class","newClass");

// para.classList.add("newClass");

// para.classList.remove("content");


// let para = document.querySelector(".content");
// let btn = document.querySelector("button");


// btn.addEventListener("click", function(){
//     para.classList.toggle("red");

//     if(para.classList.contains("red")){
//         btn.innerText = "Remove Color";
//     }else{

//     }btn.innerText = "Change color"
    
// })


// let byd = document.querySelector("body");
// let btn = document.querySelector("button");

// btn.addEventListener("click",function(){
//     byd.classList.toggle("black");
//     if(byd.classList.contains("black")){
//         btn.innerText = "Light Mode";
//     }else{
//         btn.innerText = "Dark Mode";
//     }
// })



//  dark or light 


// let toggle = document.querySelector("#toggleBtn");

// toggle.addEventListener("change", function() {
//   if (toggle.checked) {
//     document.body.style.backgroundColor = "black";
//   } else {
//     document.body.style.backgroundColor = "white";
//   }
// });


// let btn = document.querySelector(".btn");
// btn.onclick = ()=>{
//     console.log("Hello World");
//     let a = 10;
//     a++;
//     console.log(a);
// }

// let btn = document.querySelector(".btn");
// btn.onclick =  (evt) =>{
//     console.log(evt);
//      console.log(evt.type);
//       console.log(evt.target);
//        console.log(evt.clientX,evt.clientY);
// }



// let btn = document.querySelector(".btn");

// btn.addEventListener("click", () =>{
//     console.log("Handler 1");
// });

// btn.addEventListener("click", () =>{
//     console.log("Handler 2");
// });     

// const handler3 = () =>{
//     console.log("Handler 3");
// }
// btn.addEventListener("click", (handler3) )
   
  

// btn.addEventListener("click", () =>{
//     console.log("Handler 4");
// });  

// btn.removeEventListener("click", handler3)


// let btn = document.querySelector(".btn");
// let body = document.querySelector("body");
// let mode = "dark";

// btn.addEventListener("click", () =>{
//     if(mode === "dark"){
//         body.style.backgroundColor = "black";
//         body.style.color = "white";
//          btn.innerText = "Light Mode";
//          btn.style.backgroundColor = "white";
//          btn.style.color = "black";
//         mode = "light";
//     }else{
//         body.style.backgroundColor = "white";
//         body.style.color = "black";
//          btn.innerText = "Dark Mode";
//          btn.style.backgroundColor = "black";   
//          btn.style.color = "white";
       
//         mode = "dark";
//     }
// });


// let btn = document.querySelector(".btn");
// let body = document.querySelector("body");
// let mode = "dark";

// btn.addEventListener("click", () =>{
//     if (mode == "dark") {
//         mode = "light";
//         body.classList.add("light");
//         body.classList.remove("dark");
//     } else {
//         mode = "dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     }
// });\

