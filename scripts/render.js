// Render module: builds the result card, the recent searches, and messages

// Create an element with optional text and class name
function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) {
    element.textContent = text;
  }
  if (className) {
    element.className = className;
  }
  return element;
}

// Show a message in the message area
export function showMessage(area, text) {
  area.textContent = text;
}

// Build the card header: word, translation, and Save Word button
function buildHeader(word, translation) {
  const header = createElement("div", "", "card-header");
  const titles = createElement("div");
  titles.appendChild(createElement("h2", word, "card-word"));
  titles.appendChild(createElement("p", `English translation: ${translation}`, "card-translation"));
  header.appendChild(titles);

  const button = createElement("button", "Save Word", "save-button");
  button.type = "button";
  header.appendChild(button);

  return header;
}

// Build one entry: part of speech with numbered definitions and examples
function buildEntry(entry) {
  const section = createElement("div", "", "entry");
  section.appendChild(createElement("h3", entry.partOfSpeech));

  const list = createElement("ol");
  entry.definitions.slice(0, 3).forEach((item) => {
    const listItem = createElement("li");
    listItem.appendChild(createElement("span", item.definition));

    if (item.example) {
      listItem.appendChild(createElement("p", item.example, "example"));
    }

    list.appendChild(listItem);
  });

  section.appendChild(list);
  return section;
}

// Render the full result card
export function renderCard(container, word, entries, translation) {
  container.innerHTML = "";

  const card = createElement("article", "", "word-card");
  card.appendChild(buildHeader(word, translation));
  entries.forEach((entry) => {
    card.appendChild(buildEntry(entry));
  });

  container.appendChild(card);
}

// Render the recent searches as clickable chips
export function renderRecent(list, searches) {
  list.innerHTML = "";

  searches.forEach((word) => {
    const item = createElement("li");
    const chip = createElement("button", word, "recent-chip");
    chip.type = "button";
    chip.dataset.word = word;
    item.appendChild(chip);
    list.appendChild(item);
  });
}