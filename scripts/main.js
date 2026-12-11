import { getDefinitions } from "./wiktionary.js";
import { getTranslation } from "./mymemory.js";
import { renderCard, renderFavorites } from "./ui.js";
import {
  getFavorites,
  saveFavorites,
  getLastWord,
  saveLastWord,
  getSearchCount,
  increaseSearchCount
} from "./storage.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#word-input");
const resultContainer = document.querySelector("#result-container");
const favoritesList = document.querySelector("#favorites-list");
const favoritesEmpty = document.querySelector("#favorites-empty");
const searchCount = document.querySelector("#search-count");

let favorites = getFavorites();

// Show the total number of searches
function updateSearchCount() {
  searchCount.textContent = `Total searches: ${getSearchCount()}`;
}

// Search a word in both APIs and show the card. Returns true if it worked
async function searchWord(word) {
  resultContainer.innerHTML = "<p>Loading...</p>";

  try {
    // Call both APIs at the same time
    const [entries, result] = await Promise.all([
      getDefinitions(word),
      getTranslation(word)
    ]);

    renderCard(resultContainer, word, entries, result.translation);
    return true;
  } catch (error) {
    resultContainer.innerHTML = `<p>${error.message}</p>`;
    return false;
  }
}

// Add a word to the favorites list
function addFavorite(word, translation) {
  const alreadySaved = favorites.some((item) => item.word === word);
  if (alreadySaved) {
    return;
  }

  favorites.push({ word, translation });
  saveFavorites(favorites);
  renderFavorites(favoritesList, favoritesEmpty, favorites);
}

// Remove a word from the favorites list
function removeFavorite(word) {
  favorites = favorites.filter((item) => item.word !== word);
  saveFavorites(favorites);
  renderFavorites(favoritesList, favoritesEmpty, favorites);
}

// Event: submit the search form
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const word = input.value.trim().toLowerCase();
  if (!word) {
    return;
  }

  const found = await searchWord(word);
  if (found) {
    saveLastWord(word);
    increaseSearchCount();
    updateSearchCount();
  }
});

// Event: click the "Add to favorites" or "Flip card" button
resultContainer.addEventListener("click", (event) => {
  if (event.target.matches(".favorite-button")) {
    addFavorite(event.target.dataset.word, event.target.dataset.translation);
  }

  if (event.target.matches(".flip-button")) {
    resultContainer.querySelector(".word-card").classList.toggle("is-flipped");
  }
});

// Event: click a "Remove" button
favoritesList.addEventListener("click", (event) => {
  if (event.target.matches(".remove-button")) {
    removeFavorite(event.target.dataset.word);
  }
});

// Event: press Escape to clear the input
input.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    input.value = "";
  }
});

// Event: select the text when the input gets focus
input.addEventListener("focus", () => {
  input.select();
});

// Event: restore saved data when the page loads
document.addEventListener("DOMContentLoaded", () => {
  renderFavorites(favoritesList, favoritesEmpty, favorites);
  updateSearchCount();

  const lastWord = getLastWord();
  if (lastWord) {
    input.value = lastWord;
    searchWord(lastWord);
  }
});