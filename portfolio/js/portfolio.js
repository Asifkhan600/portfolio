// Portfolio Filtering and Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    initPortfolioFilter();
    initPortfolioModals();
    initLightbox();
});

// Portfolio Filtering
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide portfolio items based on filter
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Portfolio Modals
function initPortfolioModals() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('portfolioModal');
    
    if (!modal) return;
    
    const modalImage = modal.querySelector('.modal-image');
    const modalTitle = modal.querySelector('.modal-title');
    const modalDescription = modal.querySelector('.modal-description');
    const modalTech = modal.querySelector('.modal-tech');
    const modalClose = modal.querySelector('.modal-close');
    const modalLinks = modal.querySelector('.modal-links');
    
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const description = this.getAttribute('data-description');
            const tech = this.getAttribute('data-tech');
            const demoLink = this.getAttribute('data-demo');
            const githubLink = this.getAttribute('data-github');
            const image = this.querySelector('img').src;
            
            // Set modal content
            modalImage.src = image;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modalTech.textContent = `Tech: ${tech}`;
            
            // Set modal links
            modalLinks.innerHTML = '';
            if (demoLink) {
                const demoBtn = document.createElement('a');
                demoBtn.href = demoLink;
                demoBtn.target = '_blank';
                demoBtn.className = 'btn btn-primary';
                demoBtn.innerHTML = '<i class="fas fa-external-link-alt"></i> Live Demo';
                modalLinks.appendChild(demoBtn);
            }
            
            if (githubLink) {
                const githubBtn = document.createElement('a');
                githubBtn.href = githubLink;
                githubBtn.target = '_blank';
                githubBtn.className = 'btn btn-secondary';
                githubBtn.innerHTML = '<i class="fab fa-github"></i> View Code';
                modalLinks.appendChild(githubBtn);
            }
            
            // Show modal
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal
    modalClose.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Lightbox for Images
function initLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        cursor: pointer;
    `;
    
    const lightboxImg = document.createElement('img');
    lightboxImg.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        z-index: 10000;
    `;
    
    lightbox.appendChild(lightboxImg);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);
    
    // Open lightbox when clicking on portfolio images
    document.querySelectorAll('.portfolio-item img, .blog-image').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            lightboxImg.src = this.src;
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close lightbox
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target === closeBtn || e.target.tagName === 'I') {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'flex') {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Portfolio Data (Can be moved to JSON file)
const portfolioData = [
    {
        id: 1,
        title: "Business Website",
        category: "wordpress",
        description: "A responsive business website built with WordPress and Elementor for a local company.",
        tech: "WordPress, Elementor, PHP, CSS",
        demo: "https://example.com",
        github: "https://github.com",
        image: "images/portfolio/project1.jpg"
    },
    {
        id: 2,
        title: "Landing Page",
        category: "react",
        description: "High-converting landing page built with React and modern CSS animations.",
        tech: "React.js, CSS3, JavaScript",
        demo: "https://example.com",
        github: "https://github.com",
        image: "images/portfolio/project2.jpg"
    },
    {
        id: 3,
        title: "Portfolio Website",
        category: "personal",
        description: "Personal portfolio website showcasing web development projects and skills.",
        tech: "HTML5, CSS3, JavaScript",
        demo: "https://example.com",
        github: "https://github.com",
        image: "images/portfolio/project3.jpg"
    },
    {
        id: 4,
        title: "Blog Website",
        category: "wordpress",
        description: "Custom WordPress blog with SEO optimization and responsive design.",
        tech: "WordPress, PHP, MySQL, CSS",
        demo: "https://example.com",
        github: "https://github.com",
        image: "images/portfolio/project4.jpg"
    },
    {
        id: 5,
        title: "E-commerce Store",
        category: "wordpress",
        description: "Full-featured e-commerce website with WooCommerce integration.",
        tech: "WordPress, WooCommerce, PHP, JavaScript",
        demo: "https://example.com",
        github: "https://github.com",
        image: "images/portfolio/project5.jpg"
    },
    {
        id: 6,
        title: "AI Chatbot Demo",
        category: "ai",
        description: "AI-powered chatbot integrated into a website for customer support.",
        tech: "Python, OpenAI API, JavaScript, Flask",
        demo: "https://example.com",
        github: "https://github.com",
        image: "images/portfolio/project6.jpg"
    }
];

// Generate Portfolio Items from Data (for dynamic loading)
function generatePortfolioItems() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    
    if (!portfolioGrid) return;
    
    portfolioData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);
        portfolioItem.setAttribute('data-title', item.title);
        portfolioItem.setAttribute('data-description', item.description);
        portfolioItem.setAttribute('data-tech', item.tech);
        portfolioItem.setAttribute('data-demo', item.demo);
        portfolioItem.setAttribute('data-github', item.github);
        
        portfolioItem.innerHTML = `
            <div class="portfolio-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="portfolio-overlay">
                    <h3>${item.title}</h3>
                    <p>${item.tech}</p>
                    <div class="portfolio-links">
                        <a href="${item.demo}" target="_blank" class="portfolio-link">
                            <i class="fas fa-external-link-alt"></i>
                        </a>
                        <a href="${item.github}" target="_blank" class="portfolio-link">
                            <i class="fab fa-github"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="portfolio-content">
                <h3>${item.title}</h3>
                <p>${item.tech}</p>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
    
    // Reinitialize event listeners after generating items
    initPortfolioModals();
    initLightbox();
}

// Load portfolio items when page loads
generatePortfolioItems();

// Portfolio Modal CSS (injected dynamically)
const modalStyles = `
    .portfolio-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        padding: 20px;
    }
    
    .modal-content {
        background: white;
        max-width: 800px;
        width: 100%;
        border-radius: var(--radius);
        overflow: hidden;
        position: relative;
        animation: scaleIn 0.3s ease;
    }
    
    .modal-header {
        padding: 20px;
        border-bottom: 1px solid #e2e8f0;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--gray-color);
        transition: var(--transition);
    }
    
    .modal-close:hover {
        color: var(--dark-color);
    }
    
    .modal-body {
        padding: 30px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
    }
    
    .modal-image img {
        width: 100%;
        height: auto;
        border-radius: var(--radius);
        box-shadow: var(--shadow-md);
    }
    
    .modal-info h2 {
        margin-bottom: 15px;
    }
    
    .modal-description {
        color: var(--gray-color);
        margin-bottom: 20px;
        line-height: 1.6;
    }
    
    .modal-tech {
        background: #e0f2fe;
        color: var(--primary-color);
        padding: 10px 15px;
        border-radius: var(--radius);
        display: inline-block;
        margin-bottom: 20px;
        font-weight: 500;
    }
    
    .modal-links {
        display: flex;
        gap: 15px;
        margin-top: 20px;
    }
    
    @media (max-width: 768px) {
        .modal-body {
            grid-template-columns: 1fr;
        }
    }
    
    .portfolio-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 30px;
    }
    
    .portfolio-item {
        background: white;
        border-radius: var(--radius);
        overflow: hidden;
        box-shadow: var(--shadow-md);
        transition: var(--transition);
        cursor: pointer;
    }
    
    .portfolio-item:hover {
        transform: translateY(-10px);
        box-shadow: var(--shadow-lg);
    }
    
    .portfolio-image {
        position: relative;
        height: 200px;
        overflow: hidden;
    }
    
    .portfolio-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: var(--transition);
    }
    
    .portfolio-item:hover .portfolio-image img {
        transform: scale(1.1);
    }
    
    .portfolio-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(37, 99, 235, 0.9);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: var(--transition);
        color: white;
        text-align: center;
        padding: 20px;
    }
    
    .portfolio-item:hover .portfolio-overlay {
        opacity: 1;
    }
    
    .portfolio-overlay h3 {
        margin-bottom: 10px;
        font-size: 1.3rem;
    }
    
    .portfolio-links {
        display: flex;
        gap: 15px;
        margin-top: 15px;
    }
    
    .portfolio-link {
        width: 40px;
        height: 40px;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary-color);
        text-decoration: none;
        transition: var(--transition);
    }
    
    .portfolio-link:hover {
        transform: scale(1.1);
        background: var(--primary-color);
        color: white;
    }
    
    .portfolio-content {
        padding: 20px;
    }
    
    .portfolio-content h3 {
        margin-bottom: 10px;
        font-size: 1.2rem;
    }
    
    .portfolio-content p {
        color: var(--gray-color);
        font-size: 0.9rem;
    }
    
    .portfolio-filter {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-bottom: 30px;
        flex-wrap: wrap;
    }
    
    .filter-btn {
        padding: 8px 20px;
        background: white;
        border: 2px solid #e2e8f0;
        border-radius: var(--radius);
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition);
    }
    
    .filter-btn:hover,
    .filter-btn.active {
        background: var(--gradient-primary);
        color: white;
        border-color: var(--primary-color);
    }
`;

// Add modal styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);

// Create modal HTML structure
const modalHTML = `
    <div class="portfolio-modal" id="portfolioModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 class="modal-title">Project Title</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="" alt="Project Image">
                </div>
                <div class="modal-info">
                    <p class="modal-description"></p>
                    <div class="modal-tech"></div>
                    <div class="modal-links"></div>
                </div>
            </div>
        </div>
    </div>
`;

// Add modal to document body
document.body.insertAdjacentHTML('beforeend', modalHTML);