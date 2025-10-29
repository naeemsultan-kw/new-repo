document.getElementById('home-el').textContent = 0
document.getElementById('guest-el').textContent = 0

let home = document.getElementById('home-el')
let guest = document.getElementById('guest-el')
let homescore = 0
let guestscore = 0

function home1(){
    homescore += 1
    home.textContent = homescore
}
function home2(){
    homescore += 2
    home.textContent = homescore
}
function home3(){
    homescore += 3
    home.textContent = homescore
}
function guest1(){
    guestscore += 1
    guest.textContent = guestscore
}
function guest2(){
    guestscore += 2
    guest.textContent = guestscore
}
function guest3(){
    guestscore += 3
    guest.textContent = guestscore
}