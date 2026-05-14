let homescore = 0
let homesEl = document.getElementById("homescore")
let guestscore = 0
let guestsEl = document.getElementById("guestscore")


function add1() {
    homescore += 1
    homesEl.textContent = homescore
    
}

function add2(){
    homescore += 2
    homesEl.textContent = homescore

}

function add3() {
    homescore += 3
    homesEl.textContent = homescore
}
    
function add1guest() {
    guestscore += 1
    guestsEl.textContent = guestscore
        
}
    
function add2guest() {
    guestscore += 2
    guestsEl.textContent = guestscore
        
}
    
    function add3guest() {
        guestscore += 3
        guestsEl.textContent = guestscore
        
    }