import { renderFlashcard } from "./render.js";
import { getSavedWords } from "./storage.js";
import { setupMenu } from "./menu.js";

const emptyMessage = document.querySelector("#flashcards-empty");
const area = document.querySelector("#flashcards-area");
const flashcard = document.querySelector("#flashcard");
const front = document.querySelector("#card-front");
const back = document.querySelector("#card-back");
const counter = document.querySelector("#card-counter");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");

const words = getSavedWords();
let currentIndex = 0;

// Show the current card, flipping it back to the front first
function showCard() {
  const wasFlipped = flashcard.classList.contains("is-flipped");
  flashcard.classList.remove("is-flipped");

  // Wait for the flip back before changing the text
  const delay = wasFlipped ? 300 : 0;

  setTimeout(() => {
    renderFlashcard(front, back, words[currentIndex]);
    counter.textContent = `Card ${currentIndex + 1} of ${words.length}`;
  }, delay);
}

// Go to the next card
function goToNext() {
  currentIndex = (currentIndex + 1) % words.length;
  showCard();
}

// Go to the previous card
function goToPrevious() {
  currentIndex = (currentIndex - 1 + words.length) % words.length;
  showCard();
}

// Event: click the card to flip it
flashcard.addEventListener("click", () => {
  flashcard.classList.toggle("is-flipped");
});

// Event: click the Next button
nextButton.addEventListener("click", goToNext);

// Event: click the Previous button
previousButton.addEventListener("click", goToPrevious);

// Event: set up the page when it loads
document.addEventListener("DOMContentLoaded", () => {
  setupMenu();

  area.hidden = words.length === 0;
  emptyMessage.hidden = words.length > 0;

  if (words.length > 0) {
    showCard();
  }
});