import { renderSavedWords } from "./render.js";
import { getSavedWords, saveSavedWords } from "./storage.js";
import { setupMenu } from "./menu.js";

const savedList = document.querySelector("#saved-list");
const savedEmpty = document.querySelector("#saved-empty");

let savedWords = getSavedWords();

// Show the saved words list
function showSavedWords() {
  renderSavedWords(savedList, savedEmpty, savedWords);
}

// Remove a word from the saved words
function removeWord(word) {
  savedWords = savedWords.filter((item) => item.word !== word);
  saveSavedWords(savedWords);
  showSavedWords();
}

// Mark a word as learned or not learned
function toggleLearned(word, learned) {
  const item = savedWords.find((entry) => entry.word === word);

  if (item) {
    item.learned = learned;
    saveSavedWords(savedWords);
    showSavedWords();
  }
}

// Event: click the delete (trash) button
savedList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-button");

  if (button) {
    removeWord(button.dataset.word);
  }
});

// Event: change a "Mark as learned" checkbox
savedList.addEventListener("change", (event) => {
  if (event.target.matches(".learned-checkbox")) {
    toggleLearned(event.target.dataset.word, event.target.checked);
  }
});

// Event: show the saved words when the page loads
document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  showSavedWords();
});