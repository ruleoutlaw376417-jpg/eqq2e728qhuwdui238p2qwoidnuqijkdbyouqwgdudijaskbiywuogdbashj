// Admin Login Handler FUCK THIS SHITTTTTTTTTTTTTTTTTTTT
function handleAdminLogin(event) {
    event.preventDefault();
    
    const adminEmail = document.getElementById('adminEmail').value;
    const adminPassword = document.getElementById('adminPassword').value;
    const adminErrorMessage = document.getElementById('adminErrorMessage');

    // Hardcoded admin credentials for demo remove this when DB reeshman
    const ADMIN_EMAIL = 'admin@generationbridge.com';
    const ADMIN_PASSWORD = 'admin123';

    if (adminEmail === ADMIN_EMAIL && adminPassword === ADMIN_PASSWORD) {
        localStorage.setItem('isAdminLoggedIn', 'true');
        window.location.href = 'adminhome.html';
    } else {
        adminErrorMessage.textContent = 'Invalid admin credentials. Please try again.';
        adminErrorMessage.style.display = 'block';
    }
}

// Admin Logout Handler
function handleAdminLogout() {
    if (confirm('Are you sure you want to logout from admin panel?')) {
        localStorage.removeItem('isAdminLoggedIn');
        window.location.href = 'adminlog.html';
    }
}

// Check Admin Authentication
function checkAdminAuth() {
    const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn');
    const currentPage = window.location.pathname;
    
    if (!isAdminLoggedIn && currentPage.includes('admin-') && !currentPage.includes('admin-login')) {
        window.location.href = 'admin-login.html';
    }
}

// Admin Functions - Suspend User fuck this line
function adminSuspendUser(userId) {
    if (confirm('Are you sure you want to suspend this user?')) {
        const userCard = document.querySelector(`[data-admin-user-id="${userId}"]`);
        if (userCard) {
            const userName = userCard.querySelector('h3').textContent;
            alert(`User "${userName}" has been suspended for 7 days.`);
            // Add visual indication
            userCard.style.opacity = '0.5';
            userCard.style.border = '2px solid #f59e0b';
        }
    }
}

// Admin Functions - Ban User Does Jerab do 
function adminBanUser(userId) {
    if (confirm('Are you sure you want to permanently ban this user? This action cannot be undone.')) {
        const userCard = document.querySelector(`[data-admin-user-id="${userId}"]`);
        if (userCard) {
            const userName = userCard.querySelector('h3').textContent;
            alert(`User "${userName}" has been permanently banned from the platform.`);
            userCard.remove();
        }
    }
}

// Admin Functions - Delete User from Match-Up brooooooooooooo its been 6 hrs since i ate at 5am
function adminDeleteUser(matchId) {
    if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
        const userCard = document.querySelector(`[data-admin-match-id="${matchId}"]`);
        if (userCard) {
            const userName = userCard.querySelector('h3').textContent;
            alert(`User "${userName}" has been deleted from the platform.`);
            userCard.remove();
        }
    }
}

// Admin Functions - Delete Skill Post
function adminDeleteSkillPost(skillId) {
    if (confirm('Are you sure you want to delete this skill post?')) {
        const skillCard = document.querySelector(`[data-admin-skill-id="${skillId}"]`);
        if (skillCard) {
            const skillTitle = skillCard.querySelector('h3').textContent;
            alert(`Skill post "${skillTitle}" has been deleted.`);
            skillCard.remove();
        }
    }
}

// Admin Functions - Delete Story
function adminDeleteStory(storyId) {
    if (confirm('Are you sure you want to delete this story?')) {
        const storyCard = document.querySelector(`[data-admin-story-id="${storyId}"]`);
        if (storyCard) {
            const storyTitle = storyCard.querySelector('h3').textContent;
            alert(`Story "${storyTitle}" has been deleted.`);
            storyCard.remove();
        }
    }
}

// Initialize Admin Check on Page Load fuck this
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
});
// Admin Story Post Expand/Collapse Functions
function adminExpandStoryPost(postId) {
    const expandedSection = document.getElementById(postId);
    const card = expandedSection.closest('.story-card');
    
    // Hide preview elements
    const header = card.querySelector('.story-header');
    const preview = card.querySelector('.story-preview');
    const viewBtn = card.querySelector('.btn-secondary');
    const deleteBtn = card.querySelector('.btn-primary');
    const badge = card.querySelector('.category-badge');
    
    if (header) header.style.display = 'none';
    if (preview) preview.style.display = 'none';
    if (viewBtn) viewBtn.style.display = 'none';
    if (deleteBtn) deleteBtn.style.display = 'none';
    if (badge) badge.style.display = 'none';
    
    // Show expanded content
    expandedSection.style.display = 'block';
}

function adminCollapseStoryPost(postId) {
    const expandedSection = document.getElementById(postId);
    const card = expandedSection.closest('.story-card');
    
    // Show preview elements
    const header = card.querySelector('.story-header');
    const preview = card.querySelector('.story-preview');
    const viewBtn = card.querySelector('.btn-secondary');
    const deleteBtn = card.querySelector('.btn-primary');
    const badge = card.querySelector('.category-badge');
    
    if (header) header.style.display = 'block';
    if (preview) preview.style.display = 'block';
    if (viewBtn) viewBtn.style.display = 'inline-block';
    if (deleteBtn) deleteBtn.style.display = 'inline-block';
    if (badge) badge.style.display = 'inline-block';
    
    // Hide expanded content
    expandedSection.style.display = 'none';
}

// Admin Delete Comment Function This one line took me 4 hrs.
function adminDeleteComment(commentId) {
    if (confirm('Are you sure you want to delete this comment? This action cannot be undone.')) {
        const commentElement = document.querySelector(`[data-admin-comment-id="${commentId}"]`);
        if (commentElement) {
            // Get comment author name for alert
            const commentText = commentElement.querySelector('strong');
            const authorName = commentText ? commentText.textContent.replace(':', '') : 'User';
            
            // Fade out animation
            commentElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            commentElement.style.opacity = '0';
            commentElement.style.transform = 'translateX(-20px)';
            
            // Remove after animation 
            setTimeout(() => {
                commentElement.remove();
                alert(`Comment by "${authorName}" has been deleted.`);
            }, 300);
        }
    }
}