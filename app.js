// ============================================================
// BoardingHow — Core Application Logic
// ============================================================
// Handles: Auth, Routing, Sidebar, Toasts, Modals, Utilities
// ============================================================

(function () {
    'use strict';

    // ── State ──
    let currentUser = null;
    let currentProfile = null;
    let currentSection = 'dashboard';

    // ── DOM References ──
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const loginPage    = $('#loginPage');
    const appLayout    = $('#appLayout');
    const loginForm    = $('#loginForm');
    const loginEmail   = $('#loginEmail');
    const loginPassword = $('#loginPassword');
    const loginBtn     = $('#loginBtn');
    const loginError   = $('#loginError');
    const loginErrorMsg = $('#loginErrorMsg');
    const togglePwdBtn = $('#togglePassword');
    const hamburgerBtn = $('#hamburgerBtn');
    const sidebar      = $('#sidebar');
    const sidebarOverlay = $('#sidebarOverlay');
    const sidebarNav   = $('#sidebarNav');
    const pageTitle    = $('#pageTitle');
    const pageContainer = $('#pageContainer');
    const userName     = $('#userName');
    const userRole     = $('#userRole');
    const userAvatar   = $('#userAvatar');
    const logoutBtn    = $('#logoutBtn');
    const toastContainer = $('#toastContainer');

    // ── Demo accounts for previewing each role ──
    const DEMO_ACCOUNTS = {
        'user@boardinghow.local': {
            email: 'user@boardinghow.local',
            password: 'demo1234',
            role: 'tenant',
            full_name: 'Demo User',
            id: 'demo-tenant-1'
        },
        'admin@boardinghow.local': {
            email: 'admin@boardinghow.local',
            password: 'demo1234',
            role: 'manager',
            full_name: 'Demo Admin',
            id: 'demo-manager-1'
        },
        'administrator@boardinghow.local': {
            email: 'administrator@boardinghow.local',
            password: 'demo1234',
            role: 'owner',
            full_name: 'Demo Administrator',
            id: 'demo-owner-1'
        }
    };

    // ── Navigation configs per role ──
    const NAV_CONFIG = {
        owner: {
            title: 'Owner Dashboard',
            sections: [
                { id: 'dashboard',   icon: 'fas fa-chart-pie',     label: 'Dashboard' },
                { id: 'properties',  icon: 'fas fa-building',      label: 'Properties' },
                { id: 'rooms',       icon: 'fas fa-door-open',     label: 'Rooms & Beds' },
                { id: 'managers',    icon: 'fas fa-user-shield',   label: 'Managers' },
                { id: 'tenants',     icon: 'fas fa-users',         label: 'All Tenants' },
                { id: 'payments',    icon: 'fas fa-money-bill-wave', label: 'Payments' },
                { id: 'audit-logs',  icon: 'fas fa-clipboard-list', label: 'Audit Logs' },
            ]
        },
        manager: {
            title: 'Manager Dashboard',
            sections: [
                { id: 'dashboard',  icon: 'fas fa-chart-line',     label: 'Dashboard' },
                { id: 'beds',       icon: 'fas fa-bed',            label: 'Bed Status' },
                { id: 'tenants',    icon: 'fas fa-user-plus',      label: 'Tenants' },
                { id: 'leases',     icon: 'fas fa-file-contract',  label: 'Leases' },
                { id: 'payments',   icon: 'fas fa-receipt',        label: 'Payments' },
                { id: 'maintenance', icon: 'fas fa-wrench',        label: 'Maintenance' },
            ]
        },
        tenant: {
            title: 'My Dashboard',
            sections: [
                { id: 'dashboard',     icon: 'fas fa-home',           label: 'Overview' },
                { id: 'my-lease',      icon: 'fas fa-file-contract',  label: 'My Lease' },
                { id: 'my-payments',   icon: 'fas fa-credit-card',    label: 'Payments' },
                { id: 'maintenance',   icon: 'fas fa-tools',          label: 'Maintenance' },
                { id: 'my-profile',    icon: 'fas fa-user-edit',      label: 'My Profile' },
            ]
        }
    };

    // ════════════════════════════════════════════════════════
    // INITIALIZATION
    // ════════════════════════════════════════════════════════

    // Load Supabase JS SDK from CDN
    function loadSupabaseSDK() {
        return new Promise((resolve, reject) => {
            if (window.supabase && window.supabase.createClient) {
                resolve();
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load Supabase SDK'));
            document.head.appendChild(script);
        });
    }

    async function init() {
        try {
            await loadSupabaseSDK();
            initSupabase();

            if (!supabase) {
                console.error('Supabase not initialized. Check your config.');
                return;
            }

            // Check for existing session
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                await handleAuthSuccess(session.user);
            } else {
                showLogin();
            }

            // Listen for auth state changes
            supabase.auth.onAuthStateChange(async (event, session) => {
                if (event === 'SIGNED_IN' && session) {
                    await handleAuthSuccess(session.user);
                } else if (event === 'SIGNED_OUT') {
                    showLogin();
                }
            });

        } catch (err) {
            console.error('Init error:', err);
            showLogin();
        }
    }

    // ════════════════════════════════════════════════════════
    // AUTHENTICATION
    // ════════════════════════════════════════════════════════

    async function handleLogin(e) {
        e.preventDefault();
        hideLoginError();

        const email = loginEmail.value.trim();
        const password = loginPassword.value;

        if (!email || !password) {
            showLoginError('Please fill in all fields.');
            return;
        }

        const demoAccount = DEMO_ACCOUNTS[email.toLowerCase()];
        if (demoAccount && password === demoAccount.password) {
            setLoginLoading(true);
            handleDemoLogin(demoAccount);
            return;
        }

        setLoginLoading(true);

        try {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });

            if (error) {
                showLoginError(error.message);
                setLoginLoading(false);
                return;
            }

            // Auth success — onAuthStateChange will handle the rest
        } catch (err) {
            showLoginError('An unexpected error occurred. Please try again.');
            setLoginLoading(false);
        }
    }

    function handleDemoLogin(account) {
        currentUser = {
            id: account.id,
            email: account.email,
            user_metadata: {
                full_name: account.full_name,
                role: account.role,
            }
        };

        currentProfile = {
            id: account.id,
            email: account.email,
            full_name: account.full_name,
            role: account.role,
        };

        showApp();
    }

    async function handleAuthSuccess(user) {
        currentUser = user;

        // Fetch profile with role
        try {
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error) throw error;
            currentProfile = profile;
        } catch (err) {
            console.error('Profile fetch error:', err);
            // Fallback profile
            currentProfile = {
                id: user.id,
                email: user.email,
                full_name: user.user_metadata?.full_name || user.email.split('@')[0],
                role: user.user_metadata?.role || 'tenant'
            };
        }

        showApp();
    }

    async function handleLogout() {
        try {
            await supabase.auth.signOut();
        } catch (err) {
            console.error('Logout error:', err);
        }
        currentUser = null;
        currentProfile = null;
        showLogin();
    }

    // ════════════════════════════════════════════════════════
    // UI STATE MANAGEMENT
    // ════════════════════════════════════════════════════════

    function showLogin() {
        loginPage.style.display = 'flex';
        appLayout.classList.remove('active');
        loginForm.reset();
        setLoginLoading(false);
        hideLoginError();
    }

    function showApp() {
        loginPage.style.display = 'none';
        appLayout.classList.add('active');
        setLoginLoading(false);

        // Update user info in sidebar
        const name = currentProfile.full_name || 'User';
        userName.textContent = name;
        userRole.textContent = currentProfile.role;
        userAvatar.textContent = getInitials(name);

        // Build sidebar navigation
        buildSidebar(currentProfile.role);

        // Load the requested route when the URL hash matches this role's nav.
        navigateTo(getInitialSection(currentProfile.role));
    }

    function setLoginLoading(loading) {
        if (loading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }

    function showLoginError(msg) {
        loginErrorMsg.textContent = msg;
        loginError.classList.add('show');
    }

    function hideLoginError() {
        loginError.classList.remove('show');
    }

    // ════════════════════════════════════════════════════════
    // SIDEBAR & NAVIGATION
    // ════════════════════════════════════════════════════════

    function buildSidebar(role) {
        const config = NAV_CONFIG[role];
        if (!config) {
            console.error('Unknown role:', role);
            return;
        }

        sidebarNav.innerHTML = `
            <div class="nav-section-title">Main Menu</div>
            ${config.sections.map(sec => `
                <a class="nav-link" data-section="${sec.id}" href="#${sec.id}">
                    <i class="${sec.icon}"></i>
                    <span>${sec.label}</span>
                </a>
            `).join('')}
        `;

        // Bind nav clicks
        sidebarNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                navigateTo(section);
                closeSidebarMobile();
            });
        });
    }

    function getInitialSection(role) {
        const requestedSection = window.location.hash.slice(1);
        const config = NAV_CONFIG[role];

        if (config && config.sections.some(section => section.id === requestedSection)) {
            return requestedSection;
        }

        return 'dashboard';
    }

    function navigateTo(sectionId) {
        const config = NAV_CONFIG[currentProfile.role];
        const targetSection = config.sections.some(section => section.id === sectionId)
            ? sectionId
            : 'dashboard';

        if (targetSection !== sectionId) {
            navigateTo(targetSection);
            return;
        }

        currentSection = targetSection;

        // Update active nav link
        sidebarNav.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.section === targetSection);
        });

        // Update page title
        const sec = config.sections.find(s => s.id === targetSection);
        pageTitle.textContent = sec ? sec.label : 'Dashboard';

        // Load section content
        loadSection(targetSection);

        // Update URL hash
        if (window.location.hash.slice(1) !== targetSection) {
            window.location.hash = targetSection;
        }
    }

    function loadSection(sectionId) {
        const role = currentProfile.role;

        // Dispatch to the role-specific module loader
        // These will be defined in owner.js, manager.js, tenant.js
        if (window.BoardingHow && window.BoardingHow.loadSection) {
            window.BoardingHow.loadSection(role, sectionId, pageContainer, {
                supabase,
                currentUser,
                currentProfile,
                showToast,
                openModal,
                closeModal,
                formatCurrency,
                formatDate,
                getInitials,
                showConfirm,
            });
        } else {
            pageContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-puzzle-piece"></i>
                    <h3>Module Not Loaded</h3>
                    <p>The ${role} dashboard module hasn't been loaded yet. Please ensure the corresponding JS file is included.</p>
                </div>
            `;
        }
    }

    // ════════════════════════════════════════════════════════
    // MOBILE SIDEBAR
    // ════════════════════════════════════════════════════════

    function toggleSidebar() {
        sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('active');
    }

    function closeSidebarMobile() {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('active');
    }

    // ════════════════════════════════════════════════════════
    // TOAST NOTIFICATIONS
    // ════════════════════════════════════════════════════════

    function showToast(message, type = 'info', duration = 4000) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-times-circle',
            info: 'fas fa-info-circle',
            warning: 'fas fa-exclamation-triangle',
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="toast-icon ${icons[type] || icons.info}"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-dismiss"><i class="fas fa-times"></i></button>
        `;

        toastContainer.appendChild(toast);

        const dismiss = () => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        };

        toast.querySelector('.toast-dismiss').addEventListener('click', dismiss);
        setTimeout(dismiss, duration);
    }

    // ════════════════════════════════════════════════════════
    // MODAL HELPERS
    // ════════════════════════════════════════════════════════

    function openModal(title, bodyHTML, footerHTML = '') {
        // Remove existing modals
        closeModal();

        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay active';
        overlay.id = 'activeModal';
        overlay.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close" data-close-modal>
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">${bodyHTML}</div>
                ${footerHTML ? `<div class="modal-footer">${footerHTML}</div>` : ''}
            </div>
        `;

        document.body.appendChild(overlay);

        // Close on overlay click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        // Close on X button
        overlay.querySelector('[data-close-modal]').addEventListener('click', closeModal);

        // Close on Escape key
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);

        return overlay.querySelector('.modal');
    }

    function closeModal() {
        const modal = $('#activeModal');
        if (modal) modal.remove();
    }

    // ════════════════════════════════════════════════════════
    // CONFIRM DIALOG
    // ════════════════════════════════════════════════════════

    function showConfirm(message, onConfirm, confirmText = 'Confirm') {
        const bodyHTML = `<p style="color: var(--text-secondary); line-height: 1.6;">${message}</p>`;
        const footerHTML = `
            <button class="btn btn-outline btn-sm" data-close-modal>Cancel</button>
            <button class="btn btn-danger btn-sm" id="confirmActionBtn">${confirmText}</button>
        `;

        const modal = openModal('Confirm Action', bodyHTML, footerHTML);

        modal.querySelector('#confirmActionBtn').addEventListener('click', () => {
            closeModal();
            if (typeof onConfirm === 'function') onConfirm();
        });

        modal.querySelector('[data-close-modal]').addEventListener('click', closeModal);
    }

    // ════════════════════════════════════════════════════════
    // UTILITY FUNCTIONS
    // ════════════════════════════════════════════════════════

    function getInitials(name) {
        if (!name) return '??';
        return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    }

    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-PH', {
            style: 'currency',
            currency: 'PHP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(amount || 0);
    }

    function formatDate(dateStr) {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    }

    // ════════════════════════════════════════════════════════
    // PASSWORD TOGGLE
    // ════════════════════════════════════════════════════════

    if (togglePwdBtn) {
        togglePwdBtn.addEventListener('click', () => {
            const input = loginPassword;
            const icon = togglePwdBtn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    }

    // ════════════════════════════════════════════════════════
    // EVENT LISTENERS
    // ════════════════════════════════════════════════════════

    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    hamburgerBtn.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', closeSidebarMobile);

    document.querySelectorAll('[data-demo-email]').forEach(button => {
        button.addEventListener('click', () => {
            const email = button.dataset.demoEmail;
            const password = button.dataset.demoPassword;
            loginEmail.value = email;
            loginPassword.value = password;
            handleLogin(new Event('submit', { cancelable: true }));
        });
    });

    // Handle hash-based routing on load
    window.addEventListener('hashchange', () => {
        if (currentProfile) {
            const hash = window.location.hash.slice(1);
            if (hash && hash !== currentSection) navigateTo(hash);
        }
    });

    // ════════════════════════════════════════════════════════
    // GLOBAL MODULE INTERFACE
    // ════════════════════════════════════════════════════════

    // Expose a global namespace for role-specific modules to register into
    window.BoardingHow = window.BoardingHow || {};

    // Expose utilities for role modules
    window.BoardingHow.utils = {
        showToast,
        openModal,
        closeModal,
        showConfirm,
        formatCurrency,
        formatDate,
        getInitials,
        get supabase() { return supabase; },
        get currentUser() { return currentUser; },
        get currentProfile() { return currentProfile; },
    };

    // ════════════════════════════════════════════════════════
    // BOOT
    // ════════════════════════════════════════════════════════

    document.addEventListener('DOMContentLoaded', init);

})();
