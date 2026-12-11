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

// Render the saved words as cards
export function renderSavedWords(list, emptyMessage, words) {
  list.innerHTML = "";
  emptyMessage.hidden = words.length > 0;

  words.forEach((item) => {
    const card = createElement("li", "", "saved-card");
    if (item.learned) {
      card.classList.add("learned");
    }

    const top = createElement("div", "", "saved-top");
    const titles = createElement("div");
    titles.appendChild(createElement("h3", item.word, "saved-word"));
    titles.appendChild(createElement("p", item.translation, "saved-translation"));
    top.appendChild(titles);

    const deleteButton = createElement("button", "🗑", "delete-button");
    deleteButton.type = "button";
    deleteButton.dataset.word = item.word;
    deleteButton.setAttribute("aria-label", `Remove ${item.word} from saved words`);
    top.appendChild(deleteButton);
    card.appendChild(top);

    card.appendChild(createElement("p", item.definition, "saved-definition"));

    const label = createElement("label", "", "learned-label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "learned-checkbox";
    checkbox.checked = item.learned;
    checkbox.dataset.word = item.word;
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" Mark as learned"));
    card.appendChild(label);

    list.appendChild(card);
  });
}

// Render the two faces of a flashcard
export function renderFlashcard(front, back, item) {
  front.innerHTML = "";
  back.innerHTML = "";

  front.appendChild(createElement("span", item.word, "flashcard-word"));

  back.appendChild(createElement("span", item.translation, "flashcard-translation"));
  back.appendChild(createElement("span", item.definition, "flashcard-definition"));

  if (item.example) {
    back.appendChild(createElement("span", item.example, "flashcard-example"));
  }
}