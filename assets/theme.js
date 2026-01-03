// Luminell Theme JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenu.classList.toggle('active');
    });
  }
  
  // Search toggle
  const searchToggle = document.querySelector('.search-toggle');
  const searchOverlay = document.querySelector('.search-overlay');
  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', function() {
      searchOverlay.classList.toggle('active');
      if (searchOverlay.classList.contains('active')) {
        searchOverlay.querySelector('.search-input').focus();
      }
    });
  }
  
  // Close search on click outside
  document.addEventListener('click', function(e) {
    if (searchOverlay && searchOverlay.classList.contains('active')) {
      if (!searchOverlay.contains(e.target) && !searchToggle.contains(e.target)) {
        searchOverlay.classList.remove('active');
      }
    }
  });
  
  // Add to cart function
  window.addToCart = function(variantId, quantity) {
    fetch(window.routes.cart_add_url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: [{
          id: variantId,
          quantity: quantity || 1
        }]
      })
    })
    .then(response => response.json())
    .then(data => {
      // Update cart count
      updateCartCount();
      // Show notification or open cart drawer
      window.location.reload();
    })
    .catch(error => {
      console.error('Error:', error);
    });
  };
  
  // Update cart count
  function updateCartCount() {
    fetch(window.routes.cart_url + '.js')
      .then(response => response.json())
      .then(cart => {
        const cartBubble = document.querySelector('.cart-count-bubble');
        if (cart.item_count > 0) {
          if (cartBubble) {
            cartBubble.textContent = cart.item_count;
          } else {
            const cartIcon = document.querySelector('.cart-icon-wrapper');
            if (cartIcon) {
              const bubble = document.createElement('span');
              bubble.className = 'cart-count-bubble';
              bubble.textContent = cart.item_count;
              cartIcon.appendChild(bubble);
            }
          }
        } else {
          if (cartBubble) cartBubble.remove();
        }
      });
  }
  
  // Initialize cart count
  updateCartCount();
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe elements with animation classes
  document.querySelectorAll('.animate-fade-up').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    observer.observe(el);
  });
});

