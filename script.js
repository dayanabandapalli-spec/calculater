let btns = document.querySelectorAll('.btn');
let outscreen = document.querySelector('.outscreen');
let alldelete = document.querySelector("#alldelet");
let onedelet = document.querySelector('#onedelet');
let equalto = document.querySelector('#equalto');
let addition =document.querySelector("#addition");
let substraction = document.querySelector('#substraction');
let multuplaction = document.querySelector('#multiplaction');
let moddiv = document.querySelector('#moddiv');
let percentage = document.querySelector('#percentage');
let factoral = document.querySelector('#factoral');
let root = document.querySelector('#root');
let dot = document.querySelector("#dot");


let firstnum ="";
let secondnum ="";
let operator ="";
btns.forEach(function(btn){
    btn.addEventListener('click', function(){
        let value = btn.textContent;
        if(operator === ""){
            if(value === "." && firstnum.includes("."))return;
            firstnum +=value;
        }else{
            if(value === "." && secondnum.includes("."))return;
            secondnum +=value;
        }
        outscreen.textContent= firstnum + operator + secondnum;
    });
});

addition.addEventListener('click',function(){
    operator="+"
    outscreen.textContent +="+";
});
substraction.addEventListener('click',function(){
    operator="-"
    outscreen.textContent +="-";
});
multuplaction.addEventListener('click',function(){
    operator="*"
    outscreen.textContent +="*";
})
moddiv.addEventListener('click',function(){
    operator="/"
    outscreen.textContent +="/";
});
percentage.addEventListener('click',function(){
    operator="%"
    outscreen.textContent +="%";
});
factoral.addEventListener('click',function(){
    operator="!";
    outscreen.textContent += "!";
    console.log(operator)
});
root.addEventListener('click',function(){
    operator="√"
    outscreen.textContent +="√";
});
dot.addEventListener('click',function(){
    operator =="."
    outscreen.textContent +=".";
});

alldelete.addEventListener('click',function(){
    firstnum="";
    secondnum="";
    operator="";
    outscreen.textContent='';
});
onedelet.addEventListener('click',function(){
    // let str = outscreen.textContent;
    // let srr = str.slice(0,-1);
    // if(str.length > 0){
    //     outscreen.textContent = str.slice(0,-1);

    // }
    
    // console.log(str)
    // let arr =  [...str];
    // let del = arr.pop();
    // let out = arr.join(""); 
    // outscreen.textContent =out;
    // del.


    
    if(firstnum.length > 0) {
        firstnum = firstnum.slice(0,-1);
        outscreen.textContent = firstnum || "0";
        // console.log(firstnum)
    }else
    if (operator !== ""){
        operator = "";
        outscreen.textContent  = operator ;
        console.log(operator);
    }else
    if (secondnum.length > 0){
        secondnum = secondnum.slice(0,-1);
        outscreen.textContent=secondnum ;
        // console.log(secondnum);
    }
    
});
equalto.addEventListener('click',function() {
    let num1 = parseFloat(firstnum);
    let num2 = parseFloat(secondnum);
    let result = "";

    if(operator === "+"){
        result = num1 + num2;
    }else if(operator=== "-"){
        result = num1 - num2;
    }else if(operator === "/"){
        result = num1 / num2;
    }else if(operator === "!"){
        // let num1 = parseInt(firstnum);
        let fact = 1;
        if(num1 === 0 || num1 === 1){
            result = 1;
        }else if(num1 === 20){
            outscreen.textContent ="Big value"
            return
        }else {
            for(let i=2 ; i<=num1 ; i++){
                fact =fact* i;
                result = fact;
                console.log(fact)
            }
        }
    }else if(operator === "√"){
        let nums = parseInt(firstnum);
        result= Math.sqrt(nums);
    }else if(operator === "*"){
        result = num1 * num2 ;
    }else if(operator === "%"){
        result = (num1/num2)*100 +"%";
    }
    outscreen.textContent = result;
    firstnum = "";
    secondnum = "";
    operator = "";  
});