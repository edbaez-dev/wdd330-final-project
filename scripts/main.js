import { getDefinitions } from "./wiktionary.js";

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
    const entries = await getDefinitions(word);
    console.log(entries);
    resultContainer.innerHTML = "<p>Definitions found. Check the console.</p>";
  } catch (error) {
    resultContainer.innerHTML = `<p>${error.message}</p>`;
  }
});