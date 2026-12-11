import { getDefinitions } from "./wiktionary.js";
import { getTranslation } from "./mymemory.js";
import { renderCard } from "./ui.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#word-input");
const resultContainer = document.querySelector("#result-container");

// Handle the search form submission
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const word = input.value.trim().toLowerCase();
  if (!word) {
    return;
  }

  resultContainer.innerHTML = "<p>Loading...</p>";

  try {
    // Call both APIs at the same time
    const [entries, result] = await Promise.all([
      getDefinitions(word),
      getTranslation(word)
    ]);

    renderCard(resultContainer, word, entries, result.translation);
  } catch (error) {
    resultContainer.innerHTML = `<p>${error.message}</p>`;
  }
});