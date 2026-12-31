let dogButton = document.querySelector(".dog");
let catButton = document.querySelector(".cat");
let birdButton = document.querySelector(".bird");
let fishButton = document.querySelector(".fish");

let dog = document.querySelector("#dog");
let cat = document.querySelector("#cat");
let bird = document.querySelector("#bird");
let fish = document.querySelector("#fish");

function showDog() {
    console.log("clicked");
    cat.classList.add("hidden");
    bird.classList.add("hidden");
    fish.classList.add("hidden");
    dog.classList.remove("hidden");
}

function showCat() {
    console.log("clicked");
    dog.classList.add("hidden");
    bird.classList.add("hidden");
    fish.classList.add("hidden");
    cat.classList.remove("hidden");
}

function showBird() {
    console.log("clicked");
    cat.classList.add("hidden");
    dog.classList.add("hidden");
    fish.classList.add("hidden");
    bird.classList.remove("hidden");
}

function showFish() {
    console.log("clicked");
    cat.classList.add("hidden");
    bird.classList.add("hidden");
    dog.classList.add("hidden");
    fish.classList.remove("hidden");
}

dogButton.addEventListener("click", showDog);
catButton.addEventListener("click", showCat);
birdButton.addEventListener("click", showBird);
fishButton.addEventListener("click", showFish);