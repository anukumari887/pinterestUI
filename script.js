let menubar = document.querySelector(".menu")
let lineup = document.querySelector(".lineup")
let linemid = document.querySelector(".linemid")
let linedown= document.querySelector(".linedown")
let menuopt = document.querySelector(".menu-opt")

let flag = false

menubar.addEventListener("click",()=>{
    if(!flag){
    lineup.style.transform = "rotate(45deg)"
    linedown.style.transform = "rotate(-45deg)"
    linemid.style.display = "none"
    menubar.style.gap = "0px"
    menuopt.style.display = "block"
    flag = true
    }

    else {
    lineup.style.transform = "rotate(0deg)"
    linedown.style.transform = "rotate(0deg)"
    linemid.style.display = "block"
    menubar.style.gap = "2px"
    menuopt.style.display = "none"
    // lineup.style.backgroundColor = "white"
    // linedown.style.backgroundColor = "white"
    // linemid.style.backgroundColor = "white"

    flag = false
    }
})
