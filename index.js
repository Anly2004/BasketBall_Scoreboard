let homeEl=document.getElementById("home-el")
let guestEl=document.getElementById("guest-el")
let count1 = 0
let count2 = 0

function plusone(){
    count1+=1
    homeEl.textContent = count1
}

function plustwo(){
    count1+=2
    homeEl.textContent = count1
}

function plusthree(){
    count1+=3
    homeEl.textContent = count1
}

function plusoneg(){
    count2+=1
    guestEl.textContent = count2
}

function plustwog(){
    count2+=2
    guestEl.textContent = count2
}
function plusthreeg(){
    count2+=3
    guestEl.textContent = count2
}

function reset(){
    count1=0
    count2=0
    homeEl.textContent = count1
    guestEl.textContent = count2

}
