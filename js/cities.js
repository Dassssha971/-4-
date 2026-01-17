// Cities page functionality
document.addEventListener('DOMContentLoaded', function() {
    // City search functionality
    const citySearch = document.getElementById('citySearch');
    const cityCards = document.querySelectorAll('.city-card');
    
    if (citySearch) {
        citySearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            cityCards.forEach(card => {
                const cityName = card.querySelector('h4').textContent.toLowerCase();
                const cityDesc = card.querySelector('small').textContent.toLowerCase();
                
                if (cityName.includes(searchTerm) || cityDesc.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Load more cities functionality
    const loadMoreBtn = document.getElementById('loadMoreCities');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // In a real app, this would load more cities from the server
            alert('Функция загрузки дополнительных городов находится в разработке. В реальном приложении здесь бы подгружались дополнительные города с сервера.');
        });
    }
});