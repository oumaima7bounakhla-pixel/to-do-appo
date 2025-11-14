const searchButton = document.getElementById('search-button');
const searchBar = document.getElementById('search-bar');
const movieCardsContainer = document.getElementById('movie-cards-container');
const apiKey = 'your-api-key'; // Replace with your API key from TMDb or OMDb

// Function to fetch movies based on search term
async function fetchMovies(query) {
  const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`);
  const data = await response.json();
  return data.results;
}

// Function to display movie cards
function displayMovies(movies) {
  movieCardsContainer.innerHTML = ''; // Clear previous results

  movies.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');
    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
    `;
    movieCardsContainer.appendChild(movieCard);
  });
}

// Event listener for search button
searchButton.addEventListener('click', async () => {
  const query = searchBar.value.trim();
  if (query) {
    const movies = await fetchMovies(query);
    displayMovies(movies);
  }
});
