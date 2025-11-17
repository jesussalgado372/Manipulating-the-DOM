const pageTitle = document.getElementById("page-title");
const subTitle = document.getElementById("sub-title");
const changeTitleBtn = document.getElementById("change-title-btn");
const colorBtn = document.getElementById("color-btn");
const addCardBtn = document.getElementById("add-card-btn");
const clearCardsBtn = document.getElementById("clear-cards-btn");
const addCustomCardBtn = document.getElementById("add-custom-card-btn");
const customTextInput = document.getElementById("custom-text-input");
const cardsContainer = document.getElementById("cards-container");
const toggleBackgroundBtn = document.getElementById("toggle-background-btn");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const increaseFontBtn = document.getElementById("increase-font-btn");
const resetPageBtn = document.getElementById("reset-page-btn");

changeTitleBtn.addEventListener("click", () => {
  if (pageTitle.innerText === "Manipulating the DOM") {
    pageTitle.innerText = "DOM in Action!";
    subTitle.innerText = "Yes, I repurposed our assignment from today to help with this assignment";
  } else {
    pageTitle.innerText = "DOM Manipulation Playground";
    subTitle.innerText = "Click the button below to see the DOM in action.!!";
  }
});

colorBtn.addEventListener("click", () => {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.background = randomColor;
});

function createCard(text) {
  // Create a new div that will act as the card's container
  const card = document.createElement("div");
  // assign the css class 'card' so we can apply styles via css
  card.className = "card";
  // Create a p tag element to hold the text content inside of the card
  const content = document.createElement("p");
  // This will insert the text passed into the function into the p tag
  content.innerText = text;
  // create a btn that will allow the user to delete or remove the element/card
  const deleteBtn = document.createElement("button");
  //set the btn text to display on the button itself
  deleteBtn.innerText = "Delete Card";
  //this will add an event listener to the delete button
  //when clicked it runs the function that removes the removes the entire card
  deleteBtn.addEventListener("click", () => {
    card.remove(); // removes card element from DOM
  });
  //Add the p tag content to the card container
  card.appendChild(content);
  //Add the delete btn to the card container
  card.appendChild(deleteBtn);
  //Return the fully constructed element so it can be added to the page
  return card;
}

addCardBtn.addEventListener("click", () => {
  const card = createCard("I am a dynamically created card.");
  cardsContainer.appendChild(card);
});

addCustomCardBtn.addEventListener("click", () => {
  const value = customTextInput.value.trim();
  if (!value) return;

  const card = createCard(value);
  cardsContainer.appendChild(card);
  customTextInput.value = "";
});

clearCardsBtn.addEventListener("click", () => {
  cardsContainer.innerHTML = "";
});

let backgroundOn = false;

toggleBackgroundBtn.addEventListener("click", () => {
  backgroundOn = !backgroundOn;

  if (backgroundOn) {
    document.body.style.backgroundImage = "url('./assets/background.jpg')";
    document.body.style.backgroundSize = "cover";
  } else {
    document.body.style.backgroundImage = "";
  }
});

const audio = new Audio("./assets/JacobsFavoriteSong.mp3");
audio.loop = true;

let musicOn = false;

musicToggleBtn.addEventListener("click", () => {
  musicOn = !musicOn;

  if (musicOn) {
    audio.play();
  } else {
    audio.pause();
  }
});

let fontSize = 16;

increaseFontBtn.addEventListener("click", () => {
  fontSize += 2;
  document.body.style.fontSize = fontSize + "px";
});

resetPageBtn.addEventListener("click", () => {
  // Reset background
  document.body.style.background = "";
  document.body.style.backgroundImage = "";

  // Reset font size
  fontSize = 16;
  document.body.style.fontSize = "16px";

  // Reset titles
  pageTitle.innerText = "Manipulating the DOM";
  subTitle.innerText = "Click the button below to see the DOM in action";

  // Clear cards
  cardsContainer.innerHTML = "";
});