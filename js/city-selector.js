// City Selection Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initCitySelection();
    loadRecentCities();
    initLocationDetection();
    initMapInteractions();
});

// City data (in production, this would come from API)
const citiesData = [
    {
        id: 1,
        name: 'Москва',
        region: 'Московская область',
        population: '12.7M',
        traffic: 65,
        incidents: 12,
        transport: 258,
        coordinates: { lat: 55.7558, lng: 37.6173 },
        mapDot: '.moscow'
    },
    {
        id: 2,
        name: 'Санкт-Петербург',
        region: 'Ленинградская область',
        population: '5.4M',
        traffic: 45,
        incidents: 8,
        transport: 156,
        coordinates: { lat: 59.9343, lng: 30.3351 },
        mapDot: '.spb'
    },
    {
        id: 3,
        name: 'Казань',
        region: 'Татарстан',
        population: '1.3M',
        traffic: 35,
        incidents: 5,
        transport: 89,
        coordinates: { lat: 55.7961, lng: 49.1064 },
        mapDot: '.kazan'
    },
    {
        id: 4,
        name: 'Екатеринбург',
        region: 'Свердловская область',
        population: '1.5M',
        traffic: 40,
        incidents: 6,
        transport: 94,
        coordinates: { lat: 56.8389, lng: 60.6057 },
        mapDot: '.ekb'
    },
    {
        id: 5,
        name: 'Нижний Новгород',
        region: 'Нижегородская область',
        population: '1.2M',
        traffic: 38,
        incidents: 4,
        transport: 76,
        coordinates: { lat: 56.2965, lng: 43.9361 },
        mapDot: '.nnov'
    },
    {
        id: 6,
        name: 'Сочи',
        region: 'Краснодарский край',
        population: '0.4M',
        traffic: 55,
        incidents: 3,
        transport: 42,
        coordinates: { lat: 43.5855, lng: 39.7231 },
        mapDot: '.sochi'
    },
    {
        id: 7,
        name: 'Новосибирск',
        region: 'Новосибирская область',
        population: '1.6M',
        traffic: 42,
        incidents: 7,
        transport: 102,
        coordinates: { lat: 55.0084, lng: 82.9357 }
    },
    {
        id: 8,
        name: 'Ростов-на-Дону',
        region: 'Ростовская область',
        population: '1.1M',
        traffic: 37,
        incidents: 5,
        transport: 87,
        coordinates: { lat: 47.2225, lng: 39.7187 }
    },
    {
        id: 9,
        name: 'Уфа',
        region: 'Башкортостан',
        population: '1.1M',
        traffic: 33,
        incidents: 4,
        transport: 68,
        coordinates: { lat: 54.7355, lng: 55.9587 }
    },
    {
        id: 10,
        name: 'Красноярск',
        region: 'Красноярский край',
        population: '1.1M',
        traffic: 30,
        incidents: 3,
        transport: 72,
        coordinates: { lat: 56.0146, lng: 92.8932 }
    }
];

let selectedCity = null;

function initCitySelection() {
    const searchInput = document.getElementById('citySearch');
    const searchResults = document.getElementById('searchResults');
    const confirmBtn = document.getElementById('confirmSelectionBtn');

    // Search functionality
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length < 2) {
            searchResults.classList.remove('active');
            return;
        }

        const filteredCities = citiesData.filter(city => 
            city.name.toLowerCase().includes(searchTerm) ||
            city.region.toLowerCase().includes(searchTerm)
        );

        displaySearchResults(filteredCities);
    });

    // Handle search result selection
    searchResults.addEventListener('click', function(e) {
        const cityItem = e.target.closest('.search-result-item');
        if (cityItem) {
            const cityId = parseInt(cityItem.dataset.cityId);
            selectCityById(cityId);
            searchInput.value = '';
            searchResults.classList.remove('active');
        }
    });

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchResults.contains(e.target) && e.target !== searchInput) {
            searchResults.classList.remove('active');
        }
    });

    // Confirmation button
    confirmBtn.addEventListener('click', function() {
        if (selectedCity) {
            saveCitySelection();
            window.location.href = 'dashboard.html';
        }
    });
}

function displaySearchResults(cities) {
    const searchResults = document.getElementById('searchResults');
    
    if (cities.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item">Город не найден</div>';
    } else {
        searchResults.innerHTML = cities.map(city => `
            <div class="search-result-item" data-city-id="${city.id}">
                <div style="font-weight: 600;">${city.name}</div>
                <div style="font-size: 0.875rem; color: var(--gray);">${city.region}</div>
            </div>
        `).join('');
    }
    
    searchResults.classList.add('active');
}

function selectCityById(cityId) {
    const city = citiesData.find(c => c.id === cityId);
    if (!city) return;

    selectedCity = city;
    updateSelectedCityInfo(city);
    
    // Highlight map dot
    highlightMapDot(city);
    
    // Enable confirmation button
    const confirmBtn = document.getElementById('confirmSelectionBtn');
    confirmBtn.disabled = false;
    confirmBtn.classList.add('active');
}

function updateSelectedCityInfo(city) {
    const infoElement = document.getElementById('selectedCityInfo');
    const nameElement = document.getElementById('selectedCityName');
    const regionElement = document.getElementById('selectedCityRegion');
    const populationElement = document.getElementById('cityPopulation');
    const trafficElement = document.getElementById('cityTraffic');
    const incidentsElement = document.getElementById('cityIncidents');
    const transportElement = document.getElementById('cityTransport');

    nameElement.textContent = city.name;
    regionElement.textContent = city.region;
    populationElement.textContent = city.population;
    trafficElement.textContent = city.traffic + '%';
    incidentsElement.textContent = city.incidents;
    transportElement.textContent = city.transport;

    infoElement.classList.add('active');
}

function highlightMapDot(city) {
    // Remove active class from all dots
    document.querySelectorAll('.map-dot').forEach(dot => {
        dot.classList.remove('active');
    });

    // Add active class to selected city's dot
    if (city.mapDot) {
        const dot = document.querySelector(city.mapDot);
        if (dot) {
            dot.classList.add('active');
        }
    }
}

function initMapInteractions() {
    // Handle map dot clicks
    document.querySelectorAll('.map-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const cityName = this.dataset.city;
            const city = citiesData.find(c => c.name === cityName);
            if (city) {
                selectCityById(city.id);
            }
        });
    });
}

function loadRecentCities() {
    const recentCitiesList = document.getElementById('recentCitiesList');
    const recentCities = getRecentCities();

    if (recentCities.length === 0) {
        recentCitiesList.innerHTML = '<p style="color: var(--gray); text-align: center;">Нет недавних выборов</p>';
        return;
    }

    recentCitiesList.innerHTML = recentCities.map(city => `
        <div class="recent-city" onclick="selectCityById(${city.id})">
            <div class="recent-city-icon">
                <i class="fas fa-city"></i>
            </div>
            <div>
                <div class="recent-city-name">${city.name}</div>
                <div class="recent-city-region">${city.region}</div>
            </div>
        </div>
    `).join('');
}

function getRecentCities() {
    // In production, this would come from localStorage or API
    return citiesData.slice(0, 3); // Show first 3 as recent for demo
}

function initLocationDetection() {
    const detectBtn = document.getElementById('detectLocationBtn');
    
    detectBtn.addEventListener('click', function() {
        if (!navigator.geolocation) {
            alert('Геолокация не поддерживается вашим браузером');
            return;
        }

        // Show loading state
        detectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Определение...';
        detectBtn.disabled = true;

        navigator.geolocation.getCurrentPosition(
            // Success callback
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                // Find nearest city (simplified - in production use proper geocoding)
                const nearestCity = findNearestCity(userLat, userLng);
                
                if (nearestCity) {
                    selectCityById(nearestCity.id);
                    
                    // Show success message
                    const notification = document.createElement('div');
                    notification.className = 'notification';
                    notification.innerHTML = `
                        <i class="fas fa-check-circle"></i>
                        <span>Определен город: ${nearestCity.name}</span>
                    `;
                    document.body.appendChild(notification);
                    
                    setTimeout(() => notification.remove(), 3000);
                } else {
                    alert('Не удалось определить ближайший город');
                }
                
                // Reset button
                detectBtn.innerHTML = '<i class="fas fa-location-crosshairs"></i> Определить местоположение автоматически';
                detectBtn.disabled = false;
            },
            // Error callback
            function(error) {
                console.error('Geolocation error:', error);
                alert('Не удалось определить местоположение. Пожалуйста, выберите город вручную.');
                
                // Reset button
                detectBtn.innerHTML = '<i class="fas fa-location-crosshairs"></i> Определить местоположение автоматически';
                detectBtn.disabled = false;
            },
            // Options
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });
}

function findNearestCity(userLat, userLng) {
    // Simplified nearest city calculation
    // In production, use proper geocoding service
    let nearestCity = citiesData[0];
    let minDistance = calculateDistance(userLat, userLng, nearestCity.coordinates.lat, nearestCity.coordinates.lng);

    for (let i = 1; i < citiesData.length; i++) {
        const city = citiesData[i];
        if (!city.coordinates) continue;
        
        const distance = calculateDistance(userLat, userLng, city.coordinates.lat, city.coordinates.lng);
        if (distance < minDistance) {
            minDistance = distance;
            nearestCity = city;
        }
    }

    return nearestCity;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    // Haversine formula
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

function saveCitySelection() {
    if (selectedCity) {
        localStorage.setItem('selectedCity', JSON.stringify(selectedCity));
        
        // Save to recent cities
        const recentCities = getRecentCities();
        const updatedRecent = [selectedCity, ...recentCities.filter(c => c.id !== selectedCity.id)];
        localStorage.setItem('recentCities', JSON.stringify(updatedRecent));
    }
}