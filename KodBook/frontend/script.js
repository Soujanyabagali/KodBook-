// Sample data
let posts = [
    { id: 1, user: 'John Doe', content: 'Hello, world!', likes: 5 },
    { id: 2, user: 'Jane Smith', content: 'Enjoying the day!', likes: 3 }
];

let currentUser = { id: 1, name: 'John Doe', email: 'john@example.com' };

// DOM elements
const postsContainer = document.getElementById('posts');
const postForm = document.getElementById('postForm');
const postContent = document.getElementById('postContent');
const profileSection = document.getElementById('profile');
const userProfile = document.getElementById('userProfile');

// Navigation
document.querySelector('nav').addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        e.preventDefault();
        const section = e.target.getAttribute('href').substring(1);
        showSection(section);
    }
});

function showSection(section) {
    document.querySelectorAll('main section').forEach(sec => sec.style.display = 'none');
    document.getElementById(section).style.display = 'block';
    if (section === 'profile') {
        displayProfile();
    }
}

// Display posts
function displayPosts() {
    postsContainer.innerHTML = '';
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <h3>${post.user}</h3>
            <p>${post.content}</p>
            <button onclick="likePost(${post.id})">Like (${post.likes})</button>
        `;
        postsContainer.appendChild(postElement);
    });
}

// Add new post
postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const content = postContent.value.trim();
    if (content) {
        const newPost = {
            id: posts.length + 1,
            user: currentUser.name,
            content: content,
            likes: 0
        };
        posts.unshift(newPost);
        displayPosts();
        postContent.value = '';
    }
});

// Like post
function likePost(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.likes++;
        displayPosts();
    }
}

// Display profile
function displayProfile() {
    userProfile.innerHTML = `
        <h3>${currentUser.name}</h3>
        <p>Email: ${currentUser.email}</p>
        <p>Posts: ${posts.filter(p => p.user === currentUser.name).length}</p>
    `;
}

// Initialize
displayPosts();
showSection('home');
