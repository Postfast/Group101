  const books = [
  { id: 1, title: "The River Between", author: "Ngugi wa Thiong'o", genre: "Fiction", year: 1965, available: true },
  { id: 2, title: "Things Fall Apart", author: "Chinua Achebe", genre: "Fiction", year: 1958, available: false },
  { id: 3, title: "Unbowed", author: "Wangari Maathai", genre: "Memoir", year: 2006, available: true },
  { id: 4, title: "Eloquent JavaScript", author: "Marijn Haverbeke", genre: "Tech", year: 2018, available: true },
  { id: 5, title: "Dust", author: "Yvonne Adhiambo Owuor", genre: "Fiction", year: 2014, available: false },
  { id: 6, title: "Clean Code", author: "Robert C. Martin", genre: "Tech", year: 2008, available: true },
];

const list = document.getElementById('booklist');
const form = document.getElementById('bookform');
const search = document.querySelector("#search-input")
const searchButton = document.querySelector("#search-button")
const error = document.getElementById('errorMessage');
const searchForm = document.getElementById("searchform")

function renderList() {
  list.innerHTML = '';
  for (let i = 0; i < books.length; i++) {
    const li = document.createElement('li'); // Changed variable name from 'list' to 'li'
    li.textContent = `${books[i].title} - ${books[i].author} (${books[i].genre}, ${books[i].year})`;
    list.appendChild(li);
  }
}


// Display initial books when the page loads
renderList();

// Listen for form submission
form.addEventListener("submit", function(event) {
  event.preventDefault(); // Stops page refresh
console.log(new FormData(form))
  // Read the form inputs when submit is clicked
  const data = new FormData(form);
  const title = data.get('Title').trim();
  const author = data.get('Author').trim();
  const genre = data.get('Genre').trim();
  const year = data.get('Year').trim();

  // Check if ANY of the gaps are empty
  if (title === "" || author === "" || genre === "" || year === "") {
    error.textContent = "Please fill in all the gaps before submitting.";
    return; // Stops here! Nothing gets added or output.
  }
  // Clear any previous error message
  error.textContent = "";
  // Add the new book using the actual variables (no quotes around them)
  books.push({
    id: books.length + 1,
    title: title,
    author: author,
    genre: genre,
    year: Number(year),
    available: true,
  });
  // Update the screen and clear the form
  renderList();
  form.reset();
});
function renderList(listToShow = books) {
  list.innerHTML = '';

  if (listToShow.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No books found';
    list.appendChild(li);
    return;
  }

  for (let i = 0; i < listToShow.length; i++) {
    const li = document.createElement('li');
    li.textContent = `${listToShow[i].title} - ${listToShow[i].author} (${listToShow[i].genre}, ${listToShow[i].year})`;
    list.appendChild(li);
  }
}

function findBook(e) {
  e.preventDefault();

  const searchValue = search.value.trim().toLowerCase();

  // Empty search box: show all books again
  if (searchValue === "") {
    renderList();
    return;
  }

  const results = books.filter(book =>
    book.title.toLowerCase().includes(searchValue) ||
    book.author.toLowerCase().includes(searchValue) ||
    book.genre.toLowerCase().includes(searchValue) ||
    String(book.year).includes(searchValue)
  );

  renderList(results);
}

searchForm.addEventListener("submit", findBook);