// Wiktionary API module
const WIKTIONARY_URL = "https://en.wiktionary.org/api/rest_v1/page/definition/";

// Remove HTML tags from a definition string
function stripHtml(html) {
  return html.replace(/<[^>]*>/g, "").trim();
}

// Fetch the Spanish definitions of a word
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

  return entries.map((entry) => ({
    partOfSpeech: entry.partOfSpeech,
    definitions: entry.definitions
      .map((item) => stripHtml(item.definition))
      .filter((definition) => definition !== "")
  }));
}