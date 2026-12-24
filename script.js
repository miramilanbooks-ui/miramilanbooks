const books = [
  {
    title: "Wild Animals",
    desc: "Roar, jump, swim and guess your way through the wild!",
    cover: "assets/seo/cover-wild-animals.webp",
    amazon: "https://www.amazon.com/gp/product/8690525009"
  },
  {
    title: "Domestic Animals",
    desc: "Meet familiar animals from the farm and home.",
    cover: "assets/seo/cover-domestic-animals.webp",
    amazon: "https://www.amazon.com/gp/product/8690525017"
  },
  {
    title: "Sea Animals",
    desc: "Dive into an ocean of rhymes and amazing creatures.",
    cover: "assets/seo/cover-sea-animals.webp",
    amazon: "https://www.amazon.com/gp/product/B0CGL25866"
  },
  {
    title: "Insects and Bugs",
    desc: "Tiny creatures, colorful clues and big discoveries.",
    cover: "assets/seo/cover-insects-and-bugs.webp",
    amazon: "https://www.amazon.com/gp/product/8690525033"
  }
];

const grid = document.querySelector("#book-grid");
if (grid && !grid.children.length) {
  grid.innerHTML = books.map(book => `
    <article class="book-card">
      <a class="cover-link" href="${book.amazon}" target="_blank" rel="noopener noreferrer" aria-label="View ${book.title} on Amazon">
        <img class="book-cover-image" src="${book.cover}" width="2200" height="1116" decoding="async" alt="It's Guessing Time! ${book.title} book cover" loading="lazy">
      </a>
      <h3>${book.title}</h3>
      <p>${book.desc}</p>
      <a class="book-buy" href="${book.amazon}" target="_blank" rel="noopener noreferrer" aria-label="Buy ${book.title} on Amazon">View on Amazon →</a>
    </article>
  `).join("");
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();