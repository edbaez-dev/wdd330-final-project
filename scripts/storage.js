// Storage module: saves and reads data from localStorage
const FAVORITES_KEY = "favorites";
const LAST_WORD_KEY = "lastWord";
const SEARCH_COUNT_KEY = "searchCount";

// Read the favorite words list
export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
}

// Save the favorite words list
export function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

// Read the last searched word
export function getLastWord() {
  return localStorage.getItem(LAST_WORD_KEY) || "";
}

// Save the last searched word
export function saveLastWord(word) {
  localStorage.setItem(LAST_WORD_KEY, word);
}

// Read the total number of searches
export function getSearchCount() {
  return Number(localStorage.getItem(SEARCH_COUNT_KEY)) || 0;
}

// Add one to the total number of searches
export function increaseSearchCount() {
  localStorage.setItem(SEARCH_COUNT_KEY, getSearchCount() + 1);
}