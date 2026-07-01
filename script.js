// Fetch the games database
fetch('games.json')
    .then(response => response.json())
    .then(games => {
        games.forEach(game => {
            createGameCard(game);
        });
    })
    .catch(error => console.error('Error loading games:', error));

// Function to build the game cards dynamically
function createGameCard(game) {
    // Find the right section based on the game's category
    const gridId = `grid-${game.category.toLowerCase()}`;
    const gridElement = document.getElementById(gridId);

    // If the section exists, build the card
    if (gridElement) {
        const card = document.createElement('div');
        card.className = 'game-card';
        
        card.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title}">
            <h3>${game.title}</h3>
            <p>By: ${game.developer}</p>
            <a href="${game.gameUrl}" class="play-btn" target="_blank">Play Now</a>
        `;
        
        gridElement.appendChild(card);
    }
}