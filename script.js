"use strict";
const display = document.querySelector("#inputBox");
const buttons = document.querySelectorAll("button");

let string = "";
let buttonArray = Array.from(buttons);

buttonArray.forEach(function (btn) {

  btn.addEventListener("click", function (e) {

    if (e.target.innerHTML == "DEL"){
      string = string.substring(0, string.length - 1);
      display.value = string;
    }else if(e.target.innerHTML == "AC"){
        string="";
        display.value =string;  
    }else if(e.target.innerHTML == "="){
        string = eval(string);
        display.value =string;
    }else{
        string+= e.target.textContent
        display.value =string;
    }
  });
});
