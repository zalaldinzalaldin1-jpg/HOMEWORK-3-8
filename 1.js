'use strict'
let btns = document.querySelectorAll("button")
let input = document.querySelector("#input")

btns.forEach((item)=>{
    item.addEventListener("click", ()=>{
        if(item.classList.contains("bNatija")){
            console.log(input.value = eval(input.value));
        }else if(item.classList.contains("bAC")){
            input.value = ""
        }else{
            input.value += item.textContent.trim();
        }
    })
})
