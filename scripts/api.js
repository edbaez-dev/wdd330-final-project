// API module: fetches data from Wiktionary and MyMemory
const WIKTIONARY_URL = "https://en.wiktionary.org/api/rest_v1/page/definition/";
const MYMEMORY_URL = "https://api.mymemory.translated.net/get";

// Remove HTML tags from a string
function stripHtml(html) {
  return html.replace(/<[^>]*>/g, "").trim();
}

// Fetch the Spanish definitions and examples of a word
export async function getDefinitions(word) {
  const response = await fetch(`${WIKTIONARY_URL}${encodeURIComponent(word)}`);

  if (!response.ok) {
    throw new Error("Word not found in Wiktionary.");
  }

  const data = await response.json();
  const entries = data.es;

  if (!entries) {
    throw new Error("No Spanish entry found for this word.");
  }

  const result = entries
    .map((entry) => ({
      partOfSpeech: entry.partOfSpeech,
      definitions: entry.definitions
        .map((item) => ({
          definition: stripHtml(item.definition),
          example: item.examples && item.examples.length > 0 ? stripHtml(item.examples[0]) : ""
        }))
        .filter((item) => item.definition !== "")
    }))
    .filter((entry) => entry.definitions.length > 0);

  if (result.length === 0) {
    throw new Error("No definitions found for this word.");
  }

  return result;
}

// Pick the first single-word translation, or fall back to the main one
function pickBestTranslation(data) {
  const matches = data.matches || [];
  const singleWord = matches.find(
    (item) => item.translation.trim().split(" ").length === 1
  );

  return singleWord
    ? singleWord.translation.toLowerCase()
    : data.responseData.translatedText;
}

// Fetch the English translation of a Spanish word
export async function getTranslation(word) {
  const query = `?q=${encodeURIComponent(word)}&langpair=${encodeURIComponent("es|en")}`;
  const response = await fetch(`${MYMEMORY_URL}${query}`);

  if (!response.ok) {
    throw new Error("Translation service is not available.");
  }

  const data = await response.json();

  return {
    translation: pickBestTranslation(data),
    matches: data.matches
  };
}