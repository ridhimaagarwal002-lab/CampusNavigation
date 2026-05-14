document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const authOverlay = document.getElementById('auth-overlay');
    const authForm = document.getElementById('auth-form');
    const emailInput = document.getElementById('auth-email');
    const passwordInput = document.getElementById('auth-password');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const submitBtn = document.getElementById('auth-submit-btn');
    const errorMsg = document.getElementById('auth-error');
    const successMsg = document.getElementById('auth-message');
    const logoutBtn = document.getElementById('logout-btn');

    // Reference the initialized Supabase client
    const supabase = window.supabaseClient;

    let isLoginMode = true;

    // --- Check Initial Session ---
    checkSession();

    async function checkSession() {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (session) {
            // User is logged in, hide overlay
            authOverlay.classList.add('hidden');
        } else {
            // No user, show overlay
            authOverlay.classList.remove('hidden');
        }

        // Listen for future state changes (login, logout)
        supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
                authOverlay.classList.add('hidden');
            } else if (event === 'SIGNED_OUT') {
                authOverlay.classList.remove('hidden');
                // Reset form
                authForm.reset();
                errorMsg.textContent = '';
                successMsg.textContent = '';
            }
        });
    }

    // --- UI Toggle Logic ---
    tabLogin.addEventListener('click', () => {
        isLoginMode = true;
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        submitBtn.textContent = 'Initialize Link';
        errorMsg.textContent = '';
        successMsg.textContent = '';
    });

    tabSignup.addEventListener('click', () => {
        isLoginMode = false;
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        submitBtn.textContent = 'Create Profile';
        errorMsg.textContent = '';
        successMsg.textContent = '';
    });

    // --- Form Submission Logic ---
    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = emailInput.value;
        const password = passwordInput.value;
        
        // Clear messages and disable button
        errorMsg.textContent = '';
        successMsg.textContent = '';
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';

        try {
            if (isLoginMode) {
                // Handle Login
                const { data, error } = await supabase.auth.signInWithPassword({
                    email: email,
                    password: password,
                });

                if (error) throw error;
                // successful login handled by onAuthStateChange listener above
            } else {
                // Handle Signup
                const { data, error } = await supabase.auth.signUp({
                    email: email,
                    password: password,
                });

                if (error) throw error;

                // If email confirmation is required, warn user
                if (data.user && data.user.identities && data.user.identities.length === 0) {
                     errorMsg.textContent = 'Account already exists. Please sign in.';
                } else if (data.session === null) {
                    successMsg.textContent = 'Registration successful! Please check your email to confirm.';
                } else {
                    // Logged in directly (email confirmation disabled in Supabase)
                     successMsg.textContent = 'Registration successful!';
                }
            }
        } catch (error) {
            errorMsg.textContent = error.message;
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = isLoginMode ? 'Initialize Link' : 'Create Profile';
        }
    });

    // --- Logout Logic ---
    if(logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            const { error } = await supabase.auth.signOut();
            if (error) console.error('Error logging out:', error.message);
            // ui handled by onAuthStateChange
        });
    }
});
