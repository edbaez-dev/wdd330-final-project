import { getDefinitions, getTranslation } from "./api.js";
import { renderCard, renderRecent, showMessage } from "./render.js";
import {
  getSavedWords,
  saveSavedWords,
  getRecentSearches,
  addRecentSearch,
  getLastWord,
  saveLastWord
} from "./storage.js";
import { setupMenu } from "./menu.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#word-input");
const resultContainer = document.querySelector("#result-container");
const messageArea = document.querySelector("#message-area");
const recentList = document.querySelector("#recent-list");

// Data of the word currently shown in the card
let currentResult = null;

// Search a word in both APIs and show the card. Returns true if it worked
async function searchWord(word) {
  resultContainer.innerHTML = "";
  currentResult = null;
  showMessage(messageArea, "Loading...");

  try {
    // Call both APIs at the same time
    const [entries, result] = await Promise.all([
      getDefinitions(word),
      getTranslation(word)
    ]);

    currentResult = { word, translation: result.translation, entries };
    renderCard(resultContainer, word, entries, result.translation);
    showMessage(messageArea, "");
    return true;
  } catch (error) {
    const message = error instanceof TypeError
      ? "Network error. Please check your connection and try again."
      : error.message;
    showMessage(messageArea, message);
    return false;
  }
}

// Search a word and update the recent searches
async function handleSearch(word) {
  const found = await searchWord(word);

  if (found) {
    addRecentSearch(word);
    saveLastWord(word);
    renderRecent(recentList, getRecentSearches());
  }
}

// Save the word shown in the card
function saveCurrentWord() {
  if (!currentResult) {
    return;
  }

  const savedWords = getSavedWords();
  const alreadySaved = savedWords.some((item) => item.word === currentResult.word);

  if (alreadySaved) {
    showMessage(messageArea, "This word is already in your saved words.");
    return;
  }

  const firstEntry = currentResult.entries[0];
  const firstDefinition = firstEntry.definitions[0];

  savedWords.push({
    word: currentResult.word,
    translation: currentResult.translation,
    partOfSpeech: firstEntry.partOfSpeech,
    definition: firstDefinition.definition,
    example: firstDefinition.example,
    learned: false,
    dateSaved: new Date().toISOString()
  });

  saveSavedWords(savedWords);
  showMessage(messageArea, `"${currentResult.word}" was saved.`);
}

// Event: submit the search form
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const word = input.value.trim().toLowerCase();
  if (!word) {
    showMessage(messageArea, "Please enter a Spanish word.");
    return;
  }

  handleSearch(word);
});

// Event: click the "Save Word" button
resultContainer.addEventListener("click", (event) => {
  if (event.target.matches(".save-button")) {
    saveCurrentWord();
  }
});

// Event: click a recent search chip
recentList.addEventListener("click", (event) => {
  if (event.target.matches(".recent-chip")) {
    input.value = event.target.dataset.word;
    handleSearch(event.target.dataset.word);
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
  setupMenu();
  renderRecent(recentList, getRecentSearches());

  const lastWord = getLastWord();
  if (lastWord) {
    input.value = lastWord;
    searchWord(lastWord);
  }
});