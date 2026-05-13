// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

  mobileMenu.classList.toggle("show");

});


// MODAL

const modal = document.getElementById("carModal");
const closeBtn = document.getElementById("closeBtn");

const infoButtons = document.querySelectorAll(".info-btn");

const carName = document.getElementById("carName");
const carSpeed = document.getElementById("carSpeed");
const carEngine = document.getElementById("carEngine");
const carPower = document.getElementById("carPower");
const carPrice = document.getElementById("carPrice");

infoButtons.forEach(button => {

  button.addEventListener("click", () => {

    carName.textContent = button.dataset.name;
    carSpeed.textContent = button.dataset.speed;
    carEngine.textContent = button.dataset.engine;
    carPower.textContent = button.dataset.power;
    carPrice.textContent = button.dataset.price;

    modal.style.display = "flex";

  });

});


// CLOSE MODAL

closeBtn.addEventListener("click", () => {

  modal.style.display = "none";

});


// CLOSE MODAL WHEN CLICKING OUTSIDE

window.addEventListener("click", (e) => {

  if(e.target === modal){

    modal.style.display = "none";
  }

});


// NAVBAR SHADOW ON SCROLL

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.boxShadow =
    "0 5px 20px rgba(255,255,255,0.1)";
  }

  else{

    navbar.style.boxShadow = "none";
  }

});