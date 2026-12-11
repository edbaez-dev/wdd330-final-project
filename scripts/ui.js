// UI module: builds the result card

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

// Render the full result card inside the container
export function renderCard(container, word, entries, translation) {
  container.innerHTML = "";

  const card = createElement("article", "", "word-card");
  card.appendChild(buildFront(word, translation));
  card.appendChild(buildBack(entries));

  container.appendChild(card);
}