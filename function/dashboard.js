// Section IDs corresponding to sidebar link IDs
const sectionMap = {
    'won-bid': 'section-won-bid',
    'transaction': 'section-transaction',
    'settings': 'section-settings',
    'help': 'section-help'
};

function showSection(sectionId) {
    // Hide all sections
    Object.values(sectionMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    // Show the selected section
    const showEl = document.getElementById(sectionMap[sectionId]);
    if (showEl) showEl.style.display = '';
}

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.MyBid a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.id;
            showSection(sectionId);
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    // Show default section
    showSection('won-bid');
    document.getElementById('won-bid').classList.add('active');
}); 