/**
 * Load Footer Component
 * Fetches and injects the footer HTML into all pages
 */

function loadFooter() {
  // Create a placeholder if it doesn't exist
  if (!document.getElementById('footer-placeholder')) {
    const placeholder = document.createElement('div');
    placeholder.id = 'footer-placeholder';
    document.body.appendChild(placeholder);
  }

  // Fetch and inject footer
  fetch('footer.html')
    .then(response => response.text())
    .then(html => {
      document.getElementById('footer-placeholder').innerHTML = html;
    })
    .catch(error => console.error('Error loading footer:', error));
}

// Load footer when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadFooter);
} else {
  loadFooter();
}
