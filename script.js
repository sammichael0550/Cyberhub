document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing authentication system');
    
    // Toggle between login and signup forms
    const loginToggle = document.getElementById('loginToggle');
    const signupToggle = document.getElementById('signupToggle');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const loginIllustration = document.getElementById('loginIllustration');
    const signupIllustration = document.getElementById('signupIllustration');
    
    console.log('Elements found:', {
        loginToggle: !!loginToggle,
        signupToggle: !!signupToggle,
        loginForm: !!loginForm,
        signupForm: !!signupForm,
        showSignup: !!showSignup,
        showLogin: !!showLogin,
        loginIllustration: !!loginIllustration,
        signupIllustration: !!signupIllustration
    });

    // Form toggle functionality
    function showLoginForm() {
        console.log('Showing login form');
        if (loginToggle) loginToggle.classList.add('active');
        if (signupToggle) signupToggle.classList.remove('active');
        if (loginForm) loginForm.classList.add('active');
        if (signupForm) signupForm.classList.remove('active');
        if (loginIllustration) loginIllustration.style.display = 'block';
        if (signupIllustration) signupIllustration.style.display = 'none';
    }
    
    function showSignupForm() {
        console.log('Showing signup form');
        if (loginToggle) loginToggle.classList.remove('active');
        if (signupToggle) signupToggle.classList.add('active');
        if (loginForm) loginForm.classList.remove('active');
        if (signupForm) signupForm.classList.add('active');
        if (loginIllustration) loginIllustration.style.display = 'none';
        if (signupIllustration) signupIllustration.style.display = 'block';
    }
    
    // Add event listeners for form toggling
    if (loginToggle) {
        loginToggle.addEventListener('click', showLoginForm);
        console.log('Login toggle event listener added');
    }
    
    if (signupToggle) {
        signupToggle.addEventListener('click', showSignupForm);
        console.log('Signup toggle event listener added');
    }
    
    if (showSignup) {
        showSignup.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Show signup link clicked');
            showSignupForm();
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Show login link clicked');
            showLoginForm();
        });
    }
    
    // Set max date for date of birth (13 years ago)
    const dobInput = document.getElementById('dateOfBirth');
    if (dobInput) {
        const today = new Date();
        const minDate = new Date();
        minDate.setFullYear(today.getFullYear() - 100); // 100 years ago
        const maxDate = new Date();
        maxDate.setFullYear(today.getFullYear() - 13); // 13 years ago
        
        dobInput.min = minDate.toISOString().split('T')[0];
        dobInput.max = maxDate.toISOString().split('T')[0];
        console.log('Date of birth input configured');
    }
    
    // Login Form Validation
    const loginFormElement = document.getElementById('loginForm');
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');
    const loginEmailError = document.getElementById('loginEmailError');
    const loginPasswordError = document.getElementById('loginPasswordError');
    
    function validateLoginForm() {
        console.log('Validating login form');
        let isValid = true;
        
        if (!loginEmailInput || !loginPasswordInput) return false;
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(loginEmailInput.value)) {
            if (loginEmailError) {
                loginEmailError.style.display = 'block';
            }
            if (loginEmailInput) loginEmailInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (loginEmailError) {
                loginEmailError.style.display = 'none';
            }
            if (loginEmailInput) loginEmailInput.style.borderColor = '#ddd';
        }
        
        // Password validation
        if (loginPasswordInput.value.length < 6) {
            if (loginPasswordError) {
                loginPasswordError.style.display = 'block';
            }
            if (loginPasswordInput) loginPasswordInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (loginPasswordError) {
                loginPasswordError.style.display = 'none';
            }
            if (loginPasswordInput) loginPasswordInput.style.borderColor = '#ddd';
        }
        
        return isValid;
    }
    
    // Real-time login validation
    if (loginEmailInput) {
        loginEmailInput.addEventListener('input', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(loginEmailInput.value)) {
                if (loginEmailError) {
                    loginEmailError.style.display = 'none';
                }
                loginEmailInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    if (loginPasswordInput) {
        loginPasswordInput.addEventListener('input', function() {
            if (loginPasswordInput.value.length >= 6) {
                if (loginPasswordError) {
                    loginPasswordError.style.display = 'none';
                }
                loginPasswordInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    // Login form submission
    if (loginFormElement) {
        loginFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Login form submitted');
            
            if (validateLoginForm()) {
                // Show loading state
                const submitBtn = loginFormElement.querySelector('.auth-btn');
                if (submitBtn) {
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Logging in...';
                    submitBtn.disabled = true;
                    
                    // Simulate API call
                    setTimeout(function() {
                        alert('Login successful! Welcome back.');
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                }
            }
        });
    }
    
    // Signup Form Validation
    const signupFormElement = document.getElementById('signupForm');
    const nameInput = document.getElementById('fullName');
    const signupEmailInput = document.getElementById('signupEmail');
    const signupPasswordInput = document.getElementById('signupPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsInput = document.getElementById('terms');
    const genderInput = document.getElementById('gender');
    
    const nameError = document.getElementById('nameError');
    const signupEmailError = document.getElementById('signupEmailError');
    const dobError = document.getElementById('dobError');
    const genderError = document.getElementById('genderError');
    const signupPasswordError = document.getElementById('signupPasswordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const termsError = document.getElementById('termsError');
    
    // Password strength indicator
    let passwordStrength;
    if (signupPasswordInput && signupPasswordInput.parentNode) {
        passwordStrength = document.createElement('div');
        passwordStrength.className = 'password-strength';
        signupPasswordInput.parentNode.appendChild(passwordStrength);
        console.log('Password strength indicator added');
    }
    
    function validateSignupForm() {
        console.log('Validating signup form');
        let isValid = true;
        
        // Check if required elements exist
        if (!nameInput || !signupEmailInput || !dobInput || !genderInput || !signupPasswordInput || !confirmPasswordInput || !termsInput) {
            console.log('Missing form elements');
            return false;
        }
        
        // Name validation
        if (nameInput.value.trim().length < 2) {
            if (nameError) nameError.style.display = 'block';
            nameInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (nameError) nameError.style.display = 'none';
            nameInput.style.borderColor = '#ddd';
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(signupEmailInput.value)) {
            if (signupEmailError) signupEmailError.style.display = 'block';
            signupEmailInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (signupEmailError) signupEmailError.style.display = 'none';
            signupEmailInput.style.borderColor = '#ddd';
        }
        
        // Date of Birth validation
        if (!dobInput.value) {
            if (dobError) dobError.style.display = 'block';
            dobInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            // Check if user is at least 13 years old
            const dob = new Date(dobInput.value);
            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const monthDiff = today.getMonth() - dob.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
                age--;
            }
            
            if (age < 13) {
                if (dobError) {
                    dobError.textContent = 'You must be at least 13 years old';
                    dobError.style.display = 'block';
                }
                dobInput.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                if (dobError) dobError.style.display = 'none';
                dobInput.style.borderColor = '#ddd';
            }
        }
        
        // Gender validation
        if (!genderInput.value) {
            if (genderError) genderError.style.display = 'block';
            genderInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (genderError) genderError.style.display = 'none';
            genderInput.style.borderColor = '#ddd';
        }
        
        // Password validation
        const passwordRegex = /^(?=.[a-z])(?=.[A-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(signupPasswordInput.value)) {
            if (signupPasswordError) signupPasswordError.style.display = 'block';
            signupPasswordInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (signupPasswordError) signupPasswordError.style.display = 'none';
            signupPasswordInput.style.borderColor = '#ddd';
        }
        
        // Confirm Password validation
        if (signupPasswordInput.value !== confirmPasswordInput.value) {
            if (confirmPasswordError) confirmPasswordError.style.display = 'block';
            confirmPasswordInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            if (confirmPasswordError) confirmPasswordError.style.display = 'none';
            confirmPasswordInput.style.borderColor = '#ddd';
        }
        
        // Terms validation
        if (!termsInput.checked) {
            if (termsError) termsError.style.display = 'block';
            isValid = false;
        } else {
            if (termsError) termsError.style.display = 'none';
        }
        
        console.log('Signup form validation result:', isValid);
        return isValid;
    }
    
    // Real-time signup validation
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            if (nameInput.value.trim().length >= 2) {
                if (nameError) nameError.style.display = 'none';
                nameInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    if (signupEmailInput) {
        signupEmailInput.addEventListener('input', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(signupEmailInput.value)) {
                if (signupEmailError) signupEmailError.style.display = 'none';
                signupEmailInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    if (dobInput) {
        dobInput.addEventListener('change', function() {
            if (dobInput.value) {
                if (dobError) dobError.style.display = 'none';
                dobInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    if (genderInput) {
        genderInput.addEventListener('change', function() {
            if (genderInput.value) {
                if (genderError) genderError.style.display = 'none';
                genderInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    if (signupPasswordInput && passwordStrength) {
        signupPasswordInput.addEventListener('input', function() {
            const password = signupPasswordInput.value;
            const passwordRegex = /^(?=.[a-z])(?=.[A-Z])(?=.*\d).{8,}$/;
            
            // Update password strength
            if (password.length === 0) {
                passwordStrength.textContent = '';
                passwordStrength.className = 'password-strength';
            } else if (password.length < 8) {
                passwordStrength.textContent = 'Weak - Password must be at least 8 characters';
                passwordStrength.className = 'password-strength strength-weak';
            } else if (!passwordRegex.test(password)) {
                passwordStrength.textContent = 'Medium - Include uppercase, lowercase and numbers';
                passwordStrength.className = 'password-strength strength-medium';
            } else {
                passwordStrength.textContent = 'Strong - Good password!';
                passwordStrength.className = 'password-strength strength-strong';
            }
            
            if (passwordRegex.test(password)) {
                if (signupPasswordError) signupPasswordError.style.display = 'none';
                signupPasswordInput.style.borderColor = '#6a11cb';
            }
            
            // Also validate confirm password if it has value
            if (confirmPasswordInput && confirmPasswordInput.value) {
                if (password === confirmPasswordInput.value) {
                    if (confirmPasswordError) confirmPasswordError.style.display = 'none';
                    confirmPasswordInput.style.borderColor = '#6a11cb';
                }
            }
        });
    }
    
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            if (signupPasswordInput && signupPasswordInput.value === confirmPasswordInput.value) {
                if (confirmPasswordError) confirmPasswordError.style.display = 'none';
                confirmPasswordInput.style.borderColor = '#6a11cb';
            }
        });
    }
    
    if (termsInput) {
        termsInput.addEventListener('change', function() {
            if (termsInput.checked) {
                if (termsError) termsError.style.display = 'none';
            }
        });
    }
    
    // Signup form submission
    if (signupFormElement) {
        signupFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Signup form submitted');
            
            if (validateSignupForm()) {
                // Show loading state
                const submitBtn = signupFormElement.querySelector('.auth-btn');
                if (submitBtn) {
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Creating Account...';
                    submitBtn.disabled = true;
                    
                    // Collect form data
                    const formData = {
                        name: nameInput ? nameInput.value : '',
                        email: signupEmailInput ? signupEmailInput.value : '',
                        dateOfBirth: dobInput ? dobInput.value : '',
                        gender: genderInput ? genderInput.value : '',
                        password: signupPasswordInput ? signupPasswordInput.value : ''
                    };
                    
                    // Simulate API call
                    setTimeout(function() {
                        alert('Account created successfully! Welcome to LearnHub, $ {formData.name} ');
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        
                        // Switch back to login form after successful signup
                        showLoginForm();
                    }, 2000);
                }
            }
        });
    }
    
    // Social authentication buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.classList.contains('google') ? 'Google' : 'Facebook';
            const isLogin = loginForm ? loginForm.classList.contains('active') : false;
            const action = isLogin ? 'login' : 'sign up';
            
            alert('Redirecting to ${platform} authentication to $ action');
        });
    });
    
    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Password reset feature would be implemented here.');
        });
    }

    console.log('Authentication system initialized successfully!');
});