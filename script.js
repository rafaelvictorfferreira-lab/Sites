// Get DOM elements
const artistForm = document.getElementById('artistForm');
const artistNameInput = document.getElementById('artistName');
const genreInput = document.getElementById('genre');
const yearFormedInput = document.getElementById('yearFormed');
const countryInput = document.getElementById('country');
const artistsList = document.getElementById('artistsList');
const countSpan = document.getElementById('count');

// Load artists from localStorage
let artists = JSON.parse(localStorage.getItem('rockArtists')) || [];

// Display artists on page load
displayArtists();

// Add event listener to form
artistForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Create artist object
    const artist = {
        id: Date.now(),
        name: artistNameInput.value.trim(),
        genre: genreInput.value.trim(),
        yearFormed: yearFormedInput.value,
        country: countryInput.value.trim()
    };
    
    // Add to artists array
    artists.push(artist);
    
    // Save to localStorage
    localStorage.setItem('rockArtists', JSON.stringify(artists));
    
    // Clear form
    artistForm.reset();
    
    // Display updated list
    displayArtists();
    
    // Focus on first input
    artistNameInput.focus();
});

// Display all artists
function displayArtists() {
    if (artists.length === 0) {
        artistsList.innerHTML = '<p class="no-artists">No artists added yet. Start collecting!</p>';
        countSpan.textContent = '0';
        return;
    }
    
    // Clear list
    artistsList.innerHTML = '';
    
    // Create card for each artist
    artists.forEach(artist => {
        const card = document.createElement('div');
        card.className = 'artist-card';
        card.innerHTML = `
            <button class="remove-btn" onclick="removeArtist(${artist.id})" title="Remove artist">×</button>
            <h3>${escapeHtml(artist.name)}</h3>
            <div class="artist-info">
                <p><span class="label">Genre:</span> ${escapeHtml(artist.genre)}</p>
                <p><span class="label">Year Formed:</span> ${artist.yearFormed}</p>
                <p><span class="label">Country:</span> ${escapeHtml(artist.country)}</p>
            </div>
        `;
        artistsList.appendChild(card);
    });
    
    // Update count
    countSpan.textContent = artists.length;
}

// Remove artist
function removeArtist(id) {
    if (confirm('Are you sure you want to remove this artist?')) {
        artists = artists.filter(artist => artist.id !== id);
        localStorage.setItem('rockArtists', JSON.stringify(artists));
        displayArtists();
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
