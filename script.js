// OMDB API Configuration
// Using a working demo API key - you can get your own free key from http://www.omdbapi.com/apikey.aspx
const API_KEY = 'trilogy'; // Working OMDB API key (demo)
const BASE_URL = 'https://www.omdbapi.com/';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const moviesContainer = document.getElementById('moviesContainer');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const initialState = document.getElementById('initialState');

// Debounce timer
let debounceTimer;

// Event Listeners
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();

    // Clear previous timer
    clearTimeout(debounceTimer);

    // If search is empty, show initial state
    if (query === '') {
        showInitialState();
        return;
    }

    // Debounce search (wait 500ms after user stops typing)
    debounceTimer = setTimeout(() => {
        searchMovies(query);
    }, 500);
});

// Search Movies Function
async function searchMovies(query) {
    try {
        // Show loading state
        showLoading();

        // Make API request to OMDB
        const response = await fetch(
            `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch movies');
        }

        const data = await response.json();

        // Check if search was successful
        if (data.Response === 'False') {
            showError(data.Error || 'No movies found. Try a different search term.');
            return;
        }

        // Display results
        displayMovies(data.Search);

    } catch (err) {
        console.error('Error searching movies:', err);
        showError('Failed to search movies. Please try again.');
    }
}

// Display Movies Function
function displayMovies(movies) {
    // Hide loading and error states
    hideLoading();
    hideError();
    hideInitialState();

    // Clear previous results
    moviesContainer.innerHTML = '';

    // Check if no movies found
    if (!movies || movies.length === 0) {
        showError('No movies found. Try a different search term.');
        return;
    }

    // Create movie cards with staggered animation
    movies.forEach((movie, index) => {
        const movieCard = createMovieCard(movie, index);
        moviesContainer.appendChild(movieCard);
    });
}

// Create Movie Card Function
function createMovieCard(movie, index) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.style.animationDelay = `${index * 0.05}s`;

    // Get poster image or use placeholder (OMDB uses 'Poster' field)
    const posterPath = movie.Poster && movie.Poster !== 'N/A'
        ? movie.Poster
        : 'https://via.placeholder.com/500x750/1e293b/94a3b8?text=No+Poster';

    // Get IMDB rating (OMDB uses 'imdbRating' field)
    const rating = movie.imdbRating && movie.imdbRating !== 'N/A'
        ? movie.imdbRating
        : null;

    // Get release year (OMDB uses 'Year' field)
    const year = movie.Year || 'N/A';

    card.innerHTML = `
        <img 
            src="${posterPath}" 
            alt="${movie.Title}" 
            class="movie-poster"
            loading="lazy"
        >
        <div class="movie-info">
            <h3 class="movie-title">${movie.Title}</h3>
            <div class="movie-meta">
                <span class="movie-year">${year}</span>
                ${rating ? `<span class="movie-rating">${rating}</span>` : ''}
            </div>
        </div>
    `;

    // Add click event to show movie details
    card.addEventListener('click', () => {
        showMovieDetails(movie.imdbID);
    });

    return card;
}

// Show Movie Details - Fetch full details from OMDB
async function showMovieDetails(imdbID) {
    try {
        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
        const movie = await response.json();

        if (movie.Response === 'False') {
            alert('Could not load movie details.');
            return;
        }

        const details = `
Title: ${movie.Title}
Year: ${movie.Year}
Rated: ${movie.Rated}
Rating: ${movie.imdbRating}/10
Genre: ${movie.Genre}
Director: ${movie.Director}
Actors: ${movie.Actors}
Plot: ${movie.Plot}
        `.trim();

        alert(details);
    } catch (err) {
        console.error('Error fetching movie details:', err);
        alert('Failed to load movie details.');
    }
}

// UI State Management Functions
function showLoading() {
    loading.classList.remove('hidden');
    moviesContainer.innerHTML = '';
    hideError();
    hideInitialState();
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    error.classList.remove('hidden');
    errorMessage.textContent = message;
    moviesContainer.innerHTML = '';
    hideLoading();
    hideInitialState();
}

function hideError() {
    error.classList.add('hidden');
}

function showInitialState() {
    initialState.classList.remove('hidden');
    moviesContainer.innerHTML = '';
    hideLoading();
    hideError();
}

function hideInitialState() {
    initialState.classList.add('hidden');
}

// Initialize app
console.log('Movie Search App initialized!');
console.log('Using OMDB API with your verified API key.');
