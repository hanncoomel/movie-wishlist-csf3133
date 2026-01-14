// 1. Your Movie Data
let myMovies = JSON.parse(localStorage.getItem('userWishlist'))||[
];

// This function overwrites the old storage with your current 'myMovies' list
function saveToStorage() {
    localStorage.setItem('userWishlist', JSON.stringify(myMovies));
}

// 2. Update existing functions to use saveToStorage()
function updateMovieStatus(id, newStatus) {
    const movie = myMovies.find(m => m.id === id);
    if (movie) {
        movie.status = newStatus;
        
        // Save the status change to localStorage so it persists
        saveToStorage(); 
        
        const currentActiveTab = document.querySelector('.tab-btn.active').dataset.status;
        renderMovies(currentActiveTab);
    }
}

function removeMovie(id) {
    if(confirm("Are you sure?")) {
        myMovies = myMovies.filter(m => m.id !== id);
        saveToStorage(); // Save the removal
        renderMovies(document.querySelector('.tab-btn.active').dataset.status);
    }
}

// Function to modify wishlist
document.addEventListener('DOMContentLoaded', () => {
    // Initial render (shows 'watched' movies by default)
    renderMovies('Plan to Watched');

    // Tab switching logic
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Re-render movies based on the tab's data-status attribute
            renderMovies(tab.dataset.status);
        });
    });
});

// 2. The Rendering Engine
function renderMovies(filterStatus) {
    const container = document.getElementById('movie-container');
    container.innerHTML = ''; // Clear current movies

    const filtered = myMovies.filter(m => m.status === filterStatus);

    if (filtered.length === 0) {
        container.innerHTML = `<p class="no-movies">No movies found in this section.</p>`;
        return;
    }

    filtered.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <div class="movie-poster" onclick="window.location.href='details.html?id=${movie.id}'" style="cursor: pointer;">
                <img src="${movie.img}" alt="${movie.title}">
            </div>
            
            <div class="movie-info">
                <div class="movie-header">
                    <h2 class="movie-title" onclick="window.location.href='details.html?id=${movie.id}'" style="cursor: pointer;">
                        ${movie.title}
                    </h2>
                </div>
                <p class="movie-genre">${movie.genre}</p>
                <p class="movie-description">${movie.desc}</p>
            </div>
            
            <div class="action-buttons">
                <select onchange="updateMovieStatus(${movie.id}, this.value)">
                    <option value="watched" ${movie.status === 'watched' ? 'selected' : ''}>Watched</option>
                    <option value="ongoing" ${movie.status === 'ongoing' ? 'selected' : ''}>Ongoing</option>
                    <option value="dropped" ${movie.status === 'dropped' ? 'selected' : ''}>Dropped</option>
                    <option value="plan" ${movie.status === 'plan' ? 'selected' : ''}>Plan to Watch</option>
                </select>
                
                <button class="delete-btn" onclick="removeMovie(${movie.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}