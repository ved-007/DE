// Main JavaScript for EARSTOPEERS
document.addEventListener('DOMContentLoaded', function() {
    // Initialize page content
    initializePage();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load content based on page
    loadPageContent();
});

// Initialize page
function initializePage() {
    // Add active class to current nav link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search form
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletter);
    }

    // Category cards click
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('a')) {
                const href = this.querySelector('a').getAttribute('href');
                window.location.href = href;
            }
        });
    });
}

// Load page content
async function loadPageContent() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (currentPage === 'index.html' || currentPage === '') {
        await loadHomePage();
    }
}

// Load home page content
async function loadHomePage() {
    try {
        // Load trending content
        const trendingContainer = document.getElementById('trendingContainer');
        if (trendingContainer) {
            showLoading(trendingContainer);
            const trending = await api.getTrending('all', 'week');
            renderContent(trending.slice(0, 6), trendingContainer, 'mixed');
        }

        // Load top rated
        const topRatedContainer = document.getElementById('topRatedContainer');
        if (topRatedContainer) {
            showLoading(topRatedContainer);
            const topRated = await api.getTopRated('movie');
            renderContent(topRated.slice(0, 6), topRatedContainer, 'movie');
        }

        // Load tech news
        const techNewsContainer = document.getElementById('techNewsContainer');
        if (techNewsContainer) {
            const techNews = api.getTechNews();
            renderTechNews(techNews.slice(0, 4), techNewsContainer);
        }
    } catch (error) {
        console.error('Error loading home page:', error);
    }
}

// Render content cards
function renderContent(items, container, type) {
    if (!container) return;
    
    container.innerHTML = '';
    
    items.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        const title = item.title || item.name || 'Untitled';
        const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
        const year = item.release_date ? item.release_date.split('-')[0] : 
                     item.first_air_date ? item.first_air_date.split('-')[0] : '2023';
        const image = api.getImageUrl(item.poster_path);
        const mediaType = type === 'mixed' ? (item.media_type || 'movie') : type;
        
        col.innerHTML = `
            <div class="content-card" onclick="viewDetails(${item.id}, '${mediaType}')">
                <img src="${image}" alt="${title}">
                <div class="rating-badge">
                    <i class="fas fa-star"></i> ${rating}
                </div>
                <div class="card-overlay">
                    <h5>${title}</h5>
                    <p class="mb-2">${year}</p>
                    <p class="small">${item.overview ? item.overview.substring(0, 100) + '...' : 'No description available'}</p>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// Render tech news
function renderTechNews(news, container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    news.forEach(article => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-3';
        
        col.innerHTML = `
            <div class="tech-card" onclick="viewTechArticle(${article.id})">
                <img src="${article.image}" alt="${article.title}">
                <div class="tech-card-body">
                    <span class="badge bg-warning text-dark mb-2">${article.category}</span>
                    <h5 class="text-white">${article.title}</h5>
                    <p class="text-muted small">${article.description.substring(0, 80)}...</p>
                    <p class="text-muted small"><i class="fas fa-calendar"></i> ${formatDate(article.date)}</p>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// Show loading spinner
function showLoading(container) {
    container.innerHTML = `
        <div class="col-12">
            <div class="spinner-container">
                <div class="spinner-border text-warning" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        </div>
    `;
}

// Handle search
async function handleSearch(e) {
    e.preventDefault();
    
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        // Store search query and redirect to search page
        localStorage.setItem('searchQuery', query);
        window.location.href = 'search.html';
    }
}

// Handle newsletter subscription
function handleNewsletter(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Store subscription (in real app, send to backend)
    const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
    
    if (!subscriptions.includes(email)) {
        subscriptions.push(email);
        localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
        showAlert('success', 'Successfully subscribed to newsletter!');
        e.target.reset();
    } else {
        showAlert('info', 'You are already subscribed!');
    }
}

// View details page
function viewDetails(id, type) {
    localStorage.setItem('detailsId', id);
    localStorage.setItem('detailsType', type);
    window.location.href = 'details.html';
}

// View tech article
function viewTechArticle(id) {
    localStorage.setItem('techArticleId', id);
    window.location.href = 'tech-article.html';
}

// Show alert
function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Add to favorites
function addToFavorites(id, type, title, image) {
    if (!auth.isLoggedIn()) {
        showAlert('warning', 'Please login to add favorites');
        return;
    }

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const item = { id, type, title, image, addedAt: new Date().toISOString() };
    
    if (!favorites.find(f => f.id === id && f.type === type)) {
        favorites.push(item);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        showAlert('success', 'Added to favorites!');
    } else {
        showAlert('info', 'Already in favorites!');
    }
}

// Add review
function addReview(contentId, contentType, rating, comment) {
    if (!auth.isLoggedIn()) {
        showAlert('warning', 'Please login to add review');
        return false;
    }

    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    const user = auth.getCurrentUser();
    
    const review = {
        id: Date.now().toString(),
        contentId,
        contentType,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        rating,
        comment,
        createdAt: new Date().toISOString()
    };
    
    reviews.push(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    return true;
}

// Get reviews for content
function getReviews(contentId, contentType) {
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    return reviews.filter(r => r.contentId == contentId && r.contentType === contentType);
}

// Initialize demo data
function initializeDemoData() {
    // Add some demo reviews if none exist
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    
    if (reviews.length === 0) {
        const demoReviews = [
            {
                id: '1',
                contentId: 1,
                contentType: 'movie',
                userId: '2',
                userName: 'Demo User',
                userAvatar: 'https://ui-avatars.com/api/?name=Demo+User',
                rating: 5,
                comment: 'Amazing movie! Highly recommended.',
                createdAt: new Date(Date.now() - 86400000).toISOString()
            }
        ];
        
        localStorage.setItem('reviews', JSON.stringify(demoReviews));
    }
}

// Initialize demo data on load
initializeDemoData();
