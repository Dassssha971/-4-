// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    initMenu();
    initCitySearch();
    loadCities();
    initDemoControls();
    initAnimations();
});

// Mobile menu toggle
function initMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            menuToggle.innerHTML = navLinks.style.display === 'flex' ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-bars"></i>';
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navLinks.style.display = 'flex';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }
}

// City search functionality
function initCitySearch() {
    const searchInput = document.getElementById('citySearch');
    const citiesGrid = document.querySelector('.cities-grid');
    
    if (searchInput && citiesGrid) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const cityCards = citiesGrid.querySelectorAll('.city-card');
            
            cityCards.forEach(card => {
                const cityName = card.querySelector('h4').textContent.toLowerCase();
                const cityRegion = card.querySelector('small').textContent.toLowerCase();
                
                if (cityName.includes(searchTerm) || cityRegion.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Load cities data
async function loadCities() {
    const citiesGrid = document.querySelector('.cities-grid');
    if (!citiesGrid) return;
    
    try {
        // In production, fetch from API
        // const response = await fetch('/data/cities.json');
        // const cities = await response.json();
        
        // Mock data for demonstration
        const cities = [
            { name: 'Москва', region: 'Московская область', population: '12.7M' },
            { name: 'Санкт-Петербург', region: 'Ленинградская область', population: '5.4M' },
            { name: 'Новосибирск', region: 'Новосибирская область', population: '1.6M' },
            { name: 'Екатеринбург', region: 'Свердловская область', population: '1.5M' },
            { name: 'Казань', region: 'Татарстан', population: '1.3M' },
            { name: 'Нижний Новгород', region: 'Нижегородская область', population: '1.2M' },
            { name: 'Челябинск', region: 'Челябинская область', population: '1.2M' },
            { name: 'Самара', region: 'Самарская область', population: '1.1M' },
            { name: 'Омск', region: 'Омская область', population: '1.1M' },
            { name: 'Ростов-на-Дону', region: 'Ростовская область', population: '1.1M' },
            { name: 'Уфа', region: 'Башкортостан', population: '1.1M' },
            { name: 'Красноярск', region: 'Красноярский край', population: '1.1M' },
        ];
        
        citiesGrid.innerHTML = '';
        
        cities.forEach(city => {
            const card = document.createElement('a');
            card.href = 'select-city.html';
            card.className = 'city-card fade-in-up';
            card.innerHTML = `
                <i class="fas fa-city"></i>
                <h4>${city.name}</h4>
                <small>${city.region}</small>
                <div class="city-population">${city.population}</div>
            `;
            
            // Add click handler to save city selection
            card.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.setItem('selectedCity', JSON.stringify(city));
                window.location.href = 'select-city.html';
            });
            
            citiesGrid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading cities:', error);
        citiesGrid.innerHTML = '<p class="error">Не удалось загрузить список городов</p>';
    }
}

// Demo controls
function initDemoControls() {
    const controls = document.querySelectorAll('.control-btn');
    const demoMap = document.getElementById('demoMap');
    
    if (controls.length && demoMap) {
        controls.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                controls.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const view = this.dataset.view;
                updateDemoView(view, demoMap);
            });
        });
    }
}

function updateDemoView(view, container) {
    // Clear previous content
    container.innerHTML = '';
    
    // Add new content based on view
    switch(view) {
        case 'traffic':
            simulateTraffic(container);
            break;
        case 'transport':
            simulateTransport(container);
            break;
        case 'pedestrian':
            simulatePedestrian(container);
            break;
    }
}

function simulateTraffic(container) {
    // Create traffic simulation
    for (let i = 0; i < 15; i++) {
        const car = document.createElement('div');
        car.className = 'vehicle';
        car.style.left = `${Math.random() * 100}%`;
        car.style.top = `${Math.random() * 100}%`;
        car.style.animation = `trafficFlow ${10 + Math.random() * 20}s linear infinite`;
        car.style.animationDelay = `${Math.random() * 20}s`;
        container.appendChild(car);
    }
}

function simulateTransport(container) {
    // Create transport simulation
    const types = ['bus', 'tram', 'metro'];
    
    for (let i = 0; i < 10; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        const transport = document.createElement('div');
        transport.className = `vehicle ${type}`;
        transport.style.left = `${Math.random() * 100}%`;
        transport.style.top = `${Math.random() * 100}%`;
        transport.style.animation = `trafficFlow ${15 + Math.random() * 25}s linear infinite`;
        transport.style.animationDelay = `${Math.random() * 25}s`;
        container.appendChild(transport);
    }
}

function simulatePedestrian(container) {
    // Create pedestrian simulation
    for (let i = 0; i < 25; i++) {
        const person = document.createElement('div');
        person.className = 'pedestrian';
        person.style.left = `${Math.random() * 100}%`;
        person.style.top = `${Math.random() * 100}%`;
        person.style.animation = `trafficFlow ${20 + Math.random() * 30}s linear infinite`;
        person.style.animationDelay = `${Math.random() * 30}s`;
        container.appendChild(person);
    }
    
    // Add traffic lights
    for (let i = 0; i < 5; i++) {
        const light = document.createElement('div');
        light.className = 'traffic-light';
        light.style.left = `${10 + i * 20}%`;
        light.style.top = `${20 + Math.random() * 60}%`;
        container.appendChild(light);
    }
}

// Initialize animations
function initAnimations() {
    // Add intersection observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.feature-card, .city-card, .stat-card').forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// City selection handler
function selectCity(cityData) {
    localStorage.setItem('selectedCity', JSON.stringify(cityData));
    
    // Show confirmation
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Выбран город: ${cityData.name}</span>
        <a href="dashboard.html" class="btn-primary btn-small">Перейти в кабинет</a>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('authToken');
    return !!token;
}

// Logout function
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    window.location.href = 'index.html';
}

// Theme switcher (light/dark)
function initThemeSwitcher() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme') || 'light';
        
        if (currentTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
        });
    }
}