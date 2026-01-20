class AuthManager {
    handleLogin(event) {
        event.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        const storedUser = localStorage.getItem('userData');
        
        if (!storedUser) {
            errorMessage.textContent = 'No account found. Please sign up first.';
            errorMessage.style.display = 'block';
            return;
        }

        const userData = JSON.parse(storedUser);

        if (userData.email === email && userData.password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'index.html';
        } else {
            errorMessage.textContent = 'Invalid email or password. Please try again.';
            errorMessage.style.display = 'block';
        }
    }

    handleSignup(event) {
        event.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const age = document.getElementById('age').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorMessage = document.getElementById('errorMessage');
        const successMessage = document.getElementById('successMessage');

        errorMessage.style.display = 'none';
        successMessage.style.display = 'none';

        if (password !== confirmPassword) {
            errorMessage.textContent = 'Passwords do not match. Please try again.';
            errorMessage.style.display = 'block';
            return;
        }

        const existingUser = localStorage.getItem('userData');
        if (existingUser) {
            const userData = JSON.parse(existingUser);
            if (userData.email === email) {
                errorMessage.textContent = 'An account with this email already exists. Please log in.';
                errorMessage.style.display = 'block';
                return;
            }
        }

        const userData = {
            name: name,
            email: email,
            age: age,
            password: password
        };

        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');

        successMessage.textContent = 'Account created successfully! Redirecting...';
        successMessage.style.display = 'block';

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
}

// Expose globally for non-module script tags
window.AuthManager = AuthManager;
