function toggleMenu() {
    const navContainer = document.getElementById('navContainer');
    navContainer.classList.toggle('active');

    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const isExpanded = navContainer.classList.contains('active');
    hamburgerBtn.setAttribute('aria-expanded', isExpanded);

    // Change icon based on menu state
    const icon = hamburgerBtn.querySelector('i');
    if (isExpanded) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// Initialize event listeners
document.getElementById('hamburgerBtn').addEventListener('click', toggleMenu);

// Toggle services dropdown on mobile
document.querySelectorAll('.services-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            const dropdown = btn.closest('.services-dropdown');
            dropdown.classList.toggle('active');
        }
    });
});

// Close menu when clicking on a link (useful for mobile)
document.querySelectorAll('.nav-links a:not(.services-btn), .nav-buttons a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navContainer').classList.remove('active');
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const icon = hamburgerBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        hamburgerBtn.setAttribute('aria-expanded', 'false');

        // Also close any open dropdowns
        document.querySelectorAll('.services-dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    });
});

// Close menu when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('navContainer').classList.remove('active');
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const icon = hamburgerBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        hamburgerBtn.setAttribute('aria-expanded', 'false');

        // Also close any open dropdowns
        document.querySelectorAll('.services-dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Handle hamburger menu
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navContainer = document.getElementById('navContainer');
    
    if (hamburgerBtn && navContainer) {
        hamburgerBtn.addEventListener('click', function() {
            navContainer.classList.toggle('active');
        });
    }
    
    // Handle services dropdown in mobile
    const servicesDropdown = document.querySelector('.services-dropdown');
    const servicesBtn = document.querySelector('.services-btn');
    const dropdownContent = document.querySelector('.dropdown-content');
    
    if (servicesBtn && window.innerWidth <= 992) {
        servicesBtn.addEventListener('click', function(e) {
            e.preventDefault();
            servicesDropdown.classList.toggle('active');
            dropdownContent.classList.toggle('active');
        });
    }
    
    // Handle user dropdown
    const userDropdown = document.querySelector('.user-dropdown');
    const userBtn = document.querySelector('.user-btn');
    const userDropdownContent = document.querySelector('.user-dropdown-content');
    
    if (userBtn && userDropdown) {
        userBtn.addEventListener('click', function(e) {
            e.preventDefault();
            userDropdown.classList.toggle('active');
            if (window.innerWidth <= 992 && userDropdownContent) {
                userDropdownContent.classList.toggle('active');
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userDropdown.contains(e.target)) {
                userDropdown.classList.remove('active');
                if (userDropdownContent) {
                    userDropdownContent.classList.remove('active');
                }
            }
        });
    }
    
    // Handle window resize for dropdown behavior
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            // Reset mobile-specific classes on desktop
            if (userDropdownContent) {
                userDropdownContent.classList.remove('active');
            }
            if (dropdownContent) {
                dropdownContent.classList.remove('active');
            }
        }
    });
});