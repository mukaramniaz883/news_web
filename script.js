// DOM Elements
const newsContainer = document.getElementById('news-container');
const navLinks = document.querySelectorAll('.nav-links a');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

// API Key (Note: In a real application, this should be secured and not exposed in frontend code)
const API_KEY = 'a9e13a1e8c3946c6a7e5d391a26c4a4d'; // This is a demo key - you'll need to replace it with your own from NewsAPI.org
const API_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

// Categories
const categories = ['world', 'technology', 'sports', 'entertainment', 'business'];

// Initialize the page
document.addEventListener('DOMContentLoaded', init);

function init() {
    fetchNews();
    setupEventListeners();
}

function setupEventListeners() {
    // Navigation category clicks
    navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Fetch news based on category
            if (index === 0) {
                fetchNews(); // Home - all categories
            } else {
                fetchNewsByCategory(categories[index - 1]);
            }
        });
    });
    
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function fetchNews() {
    showLoading();
    
    // In a real application, we would fetch from the API
    // For demo purposes, we'll use mock data
    setTimeout(() => {
        displayNews(getMockNewsData());
    }, 1000);
}

function fetchNewsByCategory(category) {
    showLoading();
    
    // In a real application, we would fetch from the API with category parameter
    // For demo purposes, we'll use filtered mock data
    setTimeout(() => {
        const newsData = getMockNewsData().filter(news => 
            news.category.toLowerCase() === category.toLowerCase()
        );
        displayNews(newsData);
    }, 1000);
}

function performSearch() {
    const query = searchInput.value.trim();
    if (query === '') return;
    
    showLoading();
    
    // In a real application, we would fetch from the API with search query
    // For demo purposes, we'll use filtered mock data
    setTimeout(() => {
        const newsData = getMockNewsData().filter(news => 
            news.title.toLowerCase().includes(query.toLowerCase()) || 
            news.description.toLowerCase().includes(query.toLowerCase())
        );
        displayNews(newsData);
        
        // Update page title to reflect search
        document.querySelector('.section-title').textContent = `Search Results for "${query}"`;
    }, 1000);
}

function displayNews(newsData) {
    // Clear the container
    newsContainer.innerHTML = '';
    
    if (newsData.length === 0) {
        newsContainer.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                <h3>No news articles found</h3>
                <p>Please try a different search term or category</p>
            </div>
        `;
        return;
    }
    
    // Create news cards
    newsData.forEach(article => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <div class="img-container">
                <img src="${article.urlToImage}" alt="${article.title}" class="card-img">
                <span class="category-tag">${article.category}</span>
            </div>
            <div class="card-content">
                <h3 class="card-title">${article.title}</h3>
                <p class="card-desc">${article.description}</p>
                <div class="card-meta">
                    <span>${formatDate(article.publishedAt)}</span>
                    <span>${article.source.name}</span>
                </div>
                <a href="${article.url}" target="_blank" class="read-more">Read More</a>
            </div>
        `;
        newsContainer.appendChild(newsCard);
    });
}

function showLoading() {
    newsContainer.innerHTML = `
        <div class="loader-container">
            <div class="loader"></div>
        </div>
    `;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Mock data function for demonstration
function getMockNewsData() {
    return [
        {
            title: "New Breakthrough in Renewable Energy Technology",
            description: "Scientists have developed a new solar panel technology that increases efficiency by 40%, promising a greener future.",
            urlToImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            publishedAt: "2023-07-15T10:00:00Z",
            category: "Technology",
            source: { name: "Science Daily" },
            url: "#"
        },
        {
            title: "International Summit Addresses Climate Change",
            description: "World leaders gather to discuss urgent actions needed to combat climate change and reduce global carbon emissions.",
            urlToImage: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            publishedAt: "2023-07-14T15:30:00Z",
            category: "World",
            source: { name: "Global News" },
            url: "#"
        },
        {
            title: "Stock Markets Reach Record Highs",
            description: "Global stock markets surge as economic recovery continues to exceed expectations following recent challenges.",
            urlToImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            publishedAt: "2023-07-14T12:45:00Z",
            category: "Business",
            source: { name: "Financial Times" },
            url: "#"
        },
        {
            title: "National Team Wins International Championship",
            description: "After a thrilling final match, the national team brings home the trophy for the first time in 20 years.",
            urlToImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            publishedAt: "2023-07-13T20:15:00Z",
            category: "Sports",
            source: { name: "Sports Network" },
            url: "#"
        },
        {
            title: "Award-Winning Film Director Announces New Project",
            description: "The acclaimed director reveals details about an upcoming film that promises to push creative boundaries.",
            urlToImage: "https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            publishedAt: "2023-07-13T09:30:00Z",
            category: "Entertainment",
            source: { name: "Entertainment Weekly" },
            url: "#"
        },
        {
            title: "Tech Giant Unveils Revolutionary Smartphone",
            description: "The latest smartphone features groundbreaking technology that could change the mobile industry forever.",
            urlToImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            publishedAt: "2023-07-12T14:20:00Z",
            category: "Technology",
            source: { name: "Tech Review" },
            url: "#"
        }
    ];
}