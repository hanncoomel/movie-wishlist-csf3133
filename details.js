/* details.js - Handles Movie Details & Reviews */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get Movie ID
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('id'));

    // 2. Find Movie
    const movie = movieDatabase.find(m => m.id === movieId);
    const container = document.getElementById('movie-content');

    if (!movie) {
        container.innerHTML = "<h1 style='color:white; text-align:center;'>Movie not found</h1>";
        return;
    }

    // 3. Render Page Structure
    container.innerHTML = `
        <div class="poster-section">
            <img src="${movie.image}" alt="${movie.title}">
            
            <div class="review-box" style="margin-top:30px;">
                <div class="review-header">
                    <h4 style="margin:0;">User Reviews</h4>
                    <button class="btn-toggle-review" onclick="toggleReviewForm()">+ Write Review</button>
                </div>

                <div id="reviewFormBox" class="review-form-container">
                    <input type="text" id="revName" class="review-input" placeholder="Your Name">
                    
                    <select id="revRating" class="review-input">
                        <option value="10">⭐⭐⭐⭐⭐ (10/10) - Masterpiece</option>
                        <option value="9">⭐⭐⭐⭐½ (9/10) - Amazing</option>
                        <option value="8">⭐⭐⭐⭐ (8/10) - Great</option>
                        <option value="7">⭐⭐⭐½ (7/10) - Good</option>
                        <option value="6">⭐⭐⭐ (6/10) - Fine</option>
                        <option value="5">⭐⭐½ (5/10) - Average</option>
                        <option value="1">⭐ (1/10) - Terrible</option>
                    </select>

                    <textarea id="revText" class="review-input" rows="3" placeholder="What did you think of the movie?"></textarea>
                    
                    <button class="btn-wishlist" style="width:100%;" onclick="submitReview(${movie.id})">Post Review</button>
                </div>

                <div id="reviewsList">
                    </div>
            </div>
        </div>

        <div class="info-section">
            <h1>${movie.title}</h1>
            <p class="info-meta">${movie.genre} | ${movie.year}</p>
            
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:20px;">
                <div style="color:#f5c518; font-size:1.2rem;">
                    ${getStarRatingHTML(movie.rating)}
                </div>
                <span style="color:#888; font-weight:bold; font-size:1.1rem;">${movie.rating} / 10</span>
            </div>

            <div class="action-buttons">
                <button class="btn-action btn-wishlist" onclick="addToWishlist(${movie.id})">+ Add to Wishlist</button>
              
            </div>

            <h2 style="margin-bottom:15px; border-bottom:1px solid #333; padding-bottom:10px;">Synopsis</h2>
            <div class="synopsis-box">
                ${movie.synopsis || "No synopsis available."}
            </div>

            <h2 style="margin-bottom:20px; margin-top:30px; border-bottom:1px solid #333; padding-bottom:10px;">Casts & Crews</h2>
            <div class="cast-grid">
                ${movie.cast && movie.cast.length > 0 ? movie.cast.map(c => `
                    <div class="cast-card" onclick="window.location.href='artist.html?id=${c.id}'">
                        <img src="${c.image}" class="cast-img" alt="${c.name}">
                        <p style="font-size:0.9rem; margin:5px 0 0 0; color:white;">${c.name}</p>
                        <p style="font-size:0.75rem; color:#888; margin:0;">${c.role}</p>
                    </div>
                `).join('') : '<p style="color:#666;">No cast info available.</p>'}
            </div>
        </div>
    `;

    // 4. Load Reviews immediately after rendering
    loadReviews(movie.id);
});

/* --- FUNCTIONS --- */

// 1. Toggle Form Visibility
function toggleReviewForm() {
    const form = document.getElementById('reviewFormBox');
    if (form.style.display === 'none' || form.style.display === '') {
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
    }
}

// 2. Submit a New Review
function submitReview(movieId) {
    const name = document.getElementById('revName').value;
    const rating = document.getElementById('revRating').value;
    const text = document.getElementById('revText').value;

    if (!name || !text) {
        alert("Please enter both your name and a review!");
        return;
    }

    // Create Review Object
    const newReview = {
        name: name,
        rating: parseInt(rating),
        text: text,
        date: new Date().toLocaleDateString()
    };

    // Save to Local Storage
    const storageKey = 'reviews_' + movieId;
    let reviews = JSON.parse(localStorage.getItem(storageKey)) || [];
    reviews.unshift(newReview); // Add to top of list
    localStorage.setItem(storageKey, JSON.stringify(reviews));

    // Clear form and Reload List
    document.getElementById('revName').value = '';
    document.getElementById('revText').value = '';
    toggleReviewForm(); // Hide form
    loadReviews(movieId); // Refresh display
}

// 3. Load and Display Reviews
function loadReviews(movieId) {
    const container = document.getElementById('reviewsList');
    const storageKey = 'reviews_' + movieId;
    
    // Try to get saved reviews
    let reviews = JSON.parse(localStorage.getItem(storageKey));

    // If NO reviews exist yet, create some fake default ones for the demo
    if (!reviews || reviews.length === 0) {
        reviews = [
            { name: "MovieFan99", rating: 9, text: "Absolutely loved the visuals! A must watch.", date: "12/01/2025" },
            { name: "CinemaCritic", rating: 7, text: "Great acting, but the story was a bit slow in the middle.", date: "10/01/2025" }
        ];
    }

    // Render Logic
    container.innerHTML = ''; // Clear current list
    reviews.forEach(rev => {
        container.innerHTML += `
            <div class="review-item">
                <div class="review-user">
                    <span class="review-name">${rev.name}</span>
                    <span class="review-date">${rev.date}</span>
                </div>
                <div class="review-rating">
                    ${getStarRatingHTML(rev.rating)} <span style="color:#666; font-size:0.8rem;">(${rev.rating}/10)</span>
                </div>
                <div class="review-text">${rev.text}</div>
            </div>
        `;
    });
}

// 4. Generate Stars HTML (Helper)
function getStarRatingHTML(rating) {
    let html = '';
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = (rating % 2) >= 1;
    
    for (let i = 0; i < fullStars; i++) html += '<i class="fas fa-star"></i> ';
    if (hasHalfStar) html += '<i class="fas fa-star-half-alt"></i> ';
    
    // Fill empty stars if you want exactly 5 every time
    const emptyStars = 5 - Math.ceil(rating / 2);
    for (let i = 0; i < emptyStars; i++) html += '<i class="far fa-star"></i> ';

    return html;
}

// 5. Wishlist Logic
function addToWishlist(movieId) {
    const movie = movieDatabase.find(m => m.id === movieId);
    let myMovies = JSON.parse(localStorage.getItem('userWishlist')) || [];

    if (myMovies.find(m => m.id === movie.id)) {
        alert("Already in wishlist!");
        return;
    }

    myMovies.push({
        id: movie.id,
        title: movie.title,
        genre: movie.genre,
        desc: movie.synopsis,
        status: "plan",
        img: movie.image
    });

    localStorage.setItem('userWishlist', JSON.stringify(myMovies));
    alert(movie.title + " added to your wishlist!");
}