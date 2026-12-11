// MyMemory API module
const MYMEMORY_URL = "https://api.mymemory.translated.net/get";

// Fetch the English translation of a Spanish word
export async function getTranslation(word) {
  const query = `?q=${encodeURIComponent(word)}&langpair=${encodeURIComponent("es|en")}`;
  const response = await fetch(`${MYMEMORY_URL}${query}`);

  if (!response.ok) {
    throw new Error("Translation service is not available.");
  }

  const data = await response.json();

  return {
    translation: data.responseData.translatedText,
    matches: data.matches
  };
}