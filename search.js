/* search.js - Handles Searching and Filtering */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get filters from URL
    const urlParams = new URLSearchParams(window.location.search);
    
    const query = urlParams.get('query') || '';
    const genre = urlParams.get('genre') || 'All';
    const year = urlParams.get('year') || 'All';
    const rating = urlParams.get('rating') || '0';

    // 2. Update Page Title
    updatePageTitle(query, genre);

    // 3. Filter Movies
    filterMovies(query, genre, year, rating);
});

function updatePageTitle(query, genre) {
    const titleElement = document.getElementById('page-title');
    if (titleElement) {
        let text = "All Movies";
        if (query) text = `Results for "${query}"`;
        else if (genre !== 'All') text = `${genre} Movies`;
        
        titleElement.innerText = text;
    }
}

// --- MAIN FILTER LOGIC ---
function filterMovies(query, genre, year, ratingVal) {
    const container = document.getElementById('results-grid');
    if (!container) return;

    container.innerHTML = ''; // Clear previous results

    // Convert rating "9" to number 9
    const ratingNum = parseFloat(ratingVal) || 0;

    // FILTER THE DATABASE
    const matches = movieDatabase.filter(movie => {
        // 1. Search Query (Title)
        const matchTitle = movie.title.toLowerCase().includes(query.toLowerCase());
        
        // 2. Genre (FIXED: Uses .includes() instead of strict ===)
        // This allows "Animation" to find "Animation, Comedy"
        const matchGenre = genre === 'All' || movie.genre.includes(genre);
        
        // 3. Year (Exact match)
        const matchYear = year === 'All' || movie.year.toString() === year;

        // 4. Rating (Higher or equal)
        const matchRating = movie.rating >= ratingNum;

        // Return true only if ALL conditions match
        return matchTitle && matchGenre && matchYear && matchRating;
    });

    // DISPLAY RESULTS
    if (matches.length === 0) {
        container.innerHTML = '<div class="no-results">No movies found matching your filters.</div>';
        return;
    }

   // ... inside filterMovies function ...

    // DISPLAY RESULTS
    if (matches.length === 0) {
        container.innerHTML = '<div class="no-results">No movies found matching your filters.</div>';
        return;
    }

    matches.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card vertical'; 
        card.onclick = () => window.location.href = `details.html?id=${movie.id}`;
        
        // FIX: Added 'align-items: center' to the rating-row to make stars perfect
        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div class="card-content">
                <h3 style="font-size:1rem; margin-bottom:5px; color:white;">${movie.title}</h3>
                
                <div style="color:#888; font-size:0.85rem; display:flex; justify-content:space-between; align-items:center;">
                    <span>${movie.year}</span>
                    
                    <span style="color:#f5c518; display:flex; align-items:center; gap:5px;">
                        <i class="fas fa-star"></i> ${movie.rating}
                    </span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}
