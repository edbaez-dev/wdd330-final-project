// MyMemory API module
const MYMEMORY_URL = "https://api.mymemory.translated.net/get";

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