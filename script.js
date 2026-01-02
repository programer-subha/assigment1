// Sample image data (in a real app, this would come from a backend API)
const sampleImages = [
    {
        id: 1,
        url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Mountain Landscape',
        artist: 'Alex Johnson',
        likes: 245
    },
    {
        id: 2,
        url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80',
        title: 'Urban Sketch',
        artist: 'Sam Rivera',
        likes: 189
    },
    {
        id: 3,
        url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Digital Dreams',
        artist: 'Maya Chen',
        likes: 312
    },
    {
        id: 4,
        url: 'https://images.unsplash.com/photo-1513366208864-87536b8bd7b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Abstract Thoughts',
        artist: 'Jordan Lee',
        likes: 156
    },
    {
        id: 5,
        url: 'https://images.unsplash.com/photo-1543857778-c4a1a569e388?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Ocean Waves',
        artist: 'Taylor Morgan',
        likes: 278
    },
    {
        id: 6,
        url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Night Sky',
        artist: 'Casey Kim',
        likes: 421
    },
    {
        id: 7,
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Forest Path',
        artist: 'Riley Smith',
        likes: 198
    },
    {
        id: 8,
        url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'City Lights',
        artist: 'Jamie Wilson',
        likes: 334
    }
];

// Initialize the gallery on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        loadGallery();
    }
    
    if (path.includes('login.html')) {
        setupLoginForm();
    }
    
    if (path.includes('signup.html')) {
        setupSignupForm();
    }
    
    if (path.includes('profile.html')) {
        loadUserProfile();
        setupImageUpload();
    }
    
    if (path.includes('public-profile.html')) {
        loadPublicProfile();
    }
});

// Load gallery with masonry layout
function loadGallery() {
    const galleryContainer = document.getElementById('masonryGallery');
    
    if (!galleryContainer) return;
    
    // Shuffle images for random display
    const shuffledImages = [...sampleImages].sort(() => Math.random() - 0.5);
    
    // Display only 6 images on the landing page
    const displayImages = shuffledImages.slice(0, 6);
    
    displayImages.forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="image-info">
                <h3>${image.title}</h3>
                <p>By ${image.artist}</p>
                <p><i class="fas fa-heart"></i> ${image.likes} likes</p>
            </div>
        `;
        
        galleryContainer.appendChild(galleryItem);
    });
}

// Setup login form
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simple validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        // In a real app, you would send this to your backend
        console.log('Login attempt:', { email, password });
        
        // For demo purposes, redirect to profile page
        alert('Login successful! Redirecting to profile...');
        window.location.href = 'profile.html';
    });
}

// Setup signup form
function setupSignupForm() {
    const signupForm = document.getElementById('signupForm');
    
    if (!signupForm) return;
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validation
        if (!username || !email || !password || !confirmPassword) {
            alert('Please fill in all fields');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters long');
            return;
        }
        
        // In a real app, you would send this to your backend
        console.log('Signup attempt:', { username, email, password });
        
        // For demo purposes
        alert('Account created successfully! Please login.');
        window.location.href = 'login.html';
    });
}

// Load user profile
function loadUserProfile() {
    // In a real app, you would fetch user data from a backend
    const username = localStorage.getItem('username') || 'DemoUser';
    const email = localStorage.getItem('email') || 'demo@example.com';
    
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    
    if (profileName) profileName.textContent = username;
    if (profileEmail) profileEmail.textContent = email;
    
    // Load user's images
    loadUserImages();
}

// Load user's uploaded images
function loadUserImages() {
    const userImagesContainer = document.getElementById('userImages');
    
    if (!userImagesContainer) return;
    
    // In a real app, you would fetch user's images from backend
    // For demo, we'll use a subset of sample images
    const userImages = sampleImages.slice(0, 4);
    
    userImages.forEach(image => {
        const imageElement = document.createElement('div');
        imageElement.className = 'gallery-item';
        
        imageElement.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="image-info">
                <h3>${image.title}</h3>
                <p>${image.likes} likes</p>
                <button class="btn-delete" data-id="${image.id}">Delete</button>
            </div>
        `;
        
        userImagesContainer.appendChild(imageElement);
    });
    
    // Add delete functionality
    document.querySelectorAll('.btn-delete').forEach(button => {
        button.addEventListener('click', function() {
            const imageId = this.getAttribute('data-id');
            if (confirm('Are you sure you want to delete this image?')) {
                // In real app, delete from backend
                this.closest('.gallery-item').remove();
                console.log('Deleted image:', imageId);
            }
        });
    });
}

// Setup image upload
function setupImageUpload() {
    const uploadForm = document.getElementById('uploadForm');
    
    if (!uploadForm) return;
    
    uploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('imageTitle').value;
        const description = document.getElementById('imageDescription').value;
        const imageFile = document.getElementById('imageFile').files[0];
        
        if (!title || !imageFile) {
            alert('Please provide a title and select an image file');
            return;
        }
        
        // In a real app, you would upload to a server/cloud storage
        // For demo, we'll create a fake upload
        const reader = new FileReader();
        
        reader.onload = function(e) {
            // Create a new image item
            const newImage = {
                id: Date.now(), // Use timestamp as ID
                url: e.target.result,
                title: title,
                artist: localStorage.getItem('username') || 'DemoUser',
                likes: 0
            };
            
            // Add to the user's images section
            const userImagesContainer = document.getElementById('userImages');
            
            const imageElement = document.createElement('div');
            imageElement.className = 'gallery-item';
            
            imageElement.innerHTML = `
                <img src="${newImage.url}" alt="${newImage.title}">
                <div class="image-info">
                    <h3>${newImage.title}</h3>
                    <p>${description || 'No description'}</p>
                    <p>0 likes</p>
                    <button class="btn-delete" data-id="${newImage.id}">Delete</button>
                </div>
            `;
            
            // Add to beginning of container
            userImagesContainer.prepend(imageElement);
            
            // Reset form
            uploadForm.reset();
            
            alert('Image uploaded successfully!');
        };
        
        reader.readAsDataURL(imageFile);
    });
}

// Load public profile
function loadPublicProfile() {
    // Get username from URL
    const urlParams = new URLSearchParams(window.location.search);
    const username = urlParams.get('username') || 'DemoUser';
    
    const profileName = document.getElementById('publicProfileName');
    if (profileName) {
        profileName.textContent = `${username}'s Gallery`;
    }
    
    // Load user's public images
    const publicImagesContainer = document.getElementById('publicImages');
    
    if (!publicImagesContainer) return;
    
    // In a real app, you would fetch this user's images from backend
    // For demo, we'll use sample images
    sampleImages.forEach(image => {
        const imageElement = document.createElement('div');
        imageElement.className = 'gallery-item';
        
        imageElement.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="image-info">
                <h3>${image.title}</h3>
                <p>By ${image.artist}</p>
                <p><i class="fas fa-heart"></i> ${image.likes} likes</p>
            </div>
        `;
        
        publicImagesContainer.appendChild(imageElement);
    });
}

// Utility function for simulating API calls
function simulateAPIRequest(data, delay = 1000) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                success: true,
                data: data,
                timestamp: new Date().toISOString()
            });
        }, delay);
    });
}