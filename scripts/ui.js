// UI module: builds the result card and the favorites list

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

// Build the front face: word and translation
function buildFront(word, translation) {
  const front = createElement("div", "", "card-front");
  front.appendChild(createElement("h3", word, "card-word"));
  front.appendChild(createElement("p", translation, "card-translation"));
  return front;
}

// Build the back face: definitions grouped by part of speech
function buildBack(entries) {
  const back = createElement("div", "", "card-back");

  entries.forEach((entry) => {
    back.appendChild(createElement("h4", entry.partOfSpeech));
    const list = createElement("ul");

    entry.definitions.slice(0, 3).forEach((definition) => {
      list.appendChild(createElement("li", definition));
    });

    back.appendChild(list);
  });

  return back;
}

// Render the full result card and its buttons
export function renderCard(container, word, entries, translation) {
  container.innerHTML = "";

  const card = createElement("article", "", "word-card");
  const inner = createElement("div", "", "card-inner");
  inner.appendChild(buildFront(word, translation));
  inner.appendChild(buildBack(entries));
  card.appendChild(inner);
  container.appendChild(card);

  const flipButton = createElement("button", "Flip card", "flip-button");
  flipButton.type = "button";
  container.appendChild(flipButton);

  const button = createElement("button", "Add to favorites", "favorite-button");
  button.type = "button";
  button.dataset.word = word;
  button.dataset.translation = translation;
  container.appendChild(button);
}

// Render the list of favorite words
export function renderFavorites(list, emptyMessage, favorites) {
  list.innerHTML = "";
  emptyMessage.hidden = favorites.length > 0;

  favorites.forEach((item) => {
    const listItem = createElement("li", "", "favorite-item");
    listItem.appendChild(createElement("span", `${item.word} - ${item.translation}`));

    const removeButton = createElement("button", "Remove", "remove-button");
    removeButton.type = "button";
    removeButton.dataset.word = item.word;
    removeButton.setAttribute("aria-label", `Remove ${item.word} from favorites`);
    listItem.appendChild(removeButton);

    list.appendChild(listItem);
  });
}