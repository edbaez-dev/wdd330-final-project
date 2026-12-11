// Storage module: saves and reads data from localStorage
const SAVED_KEY = "savedWords";
const RECENT_KEY = "recentSearches";
const LAST_WORD_KEY = "lastWord";
const MAX_RECENT = 5;

// Read the saved words list
export function getSavedWords() {
  return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
}

// Save the saved words list
export function saveSavedWords(words) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(words));
}

// Read the recent searches
export function getRecentSearches() {
  return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
}

// Add a word at the start of the recent searches
export function addRecentSearch(word) {
  const recent = getRecentSearches().filter((item) => item !== word);
  recent.unshift(word);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, MAX_RECENT)));
}

// Read the last searched word
export function getLastWord() {
  return localStorage.getItem(LAST_WORD_KEY) || "";
}

// Save the last searched word
export function saveLastWord(word) {
  localStorage.setItem(LAST_WORD_KEY, word);
}