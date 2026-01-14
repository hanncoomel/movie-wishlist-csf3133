document.addEventListener('DOMContentLoaded', () => {
    // 1. READ THE URL
    const urlParams = new URLSearchParams(window.location.search);
    const artistId = parseInt(urlParams.get('id'));

    // 2. FIND THE ARTIST
    const artist = artistDatabase.find(a => a.id === artistId);
    
    const container = document.getElementById('artist-container');

    if (!artist) {
        container.innerHTML = "<h1 style='color:white;'>Artist not found</h1>";
        return;
    }

    // 3. INJECT THE HTML (Clean version without placeholder bars)
    container.innerHTML = `
        <div class="artist-header">
            <h1>${artist.name}</h1>
        </div>

        <div class="artist-content">
            <div class="artist-photo">
                <img src="${artist.image}" alt="${artist.name}">
            </div>

            <div class="artist-details-box">
                <h2 style="margin-bottom:10px; color: #f5c518;">Known For</h2>
                <h3 style="margin-bottom:20px; color: white;">${artist.knownFor}</h3>
                
                <p style="color:#aaa; font-style: italic;">
                    "Role details and character background info."
                </p>
                </div>
        </div>

        <div class="bio-section">
            <h3>Biography</h3>
            <p class="bio-text">${artist.bio}</p>
        </div>
    `;
});