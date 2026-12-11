import { getDefinitions } from "./wiktionary.js";
import { getTranslation } from "./mymemory.js";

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
    const [entries, translation] = await Promise.all([
      getDefinitions(word),
      getTranslation(word)
    ]);

    console.log(entries);
    console.log(translation);
    resultContainer.innerHTML = "<p>Data loaded. Check the console.</p>";
  } catch (error) {
    resultContainer.innerHTML = `<p>${error.message}</p>`;
  }
});