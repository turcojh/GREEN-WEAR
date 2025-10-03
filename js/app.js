// GreenWear - JavaScript Application
let cart = JSON.parse(localStorage.getItem('greenwear-cart')) || [];
let products = [];
let filteredProducts = [];

// DOM Elements
const elements = {
  navbar: document.getElementById('navbar'),
  navMenu: document.getElementById('nav-menu'),
  menuToggle: document.getElementById('menu-toggle'),
  navLinks: document.querySelectorAll('.nav-link'),
  cartBtn: document.getElementById('cart-btn'),
  cartCount: document.getElementById('cart-count'),
  cartSection: document.getElementById('carrito'),
  cartContent: document.getElementById('cart-content'),
  featuredProducts: document.getElementById('featured-products'),
  productsGrid: document.getElementById('products-grid'),
  productsCount: document.getElementById('products-count'),
  clearFilters: document.getElementById('clear-filters'),
  sortSelect: document.getElementById('sort-select'),
  backToTop: document.getElementById('back-to-top'),
  cookieBanner: document.getElementById('cookie-banner'),
  acceptCookies: document.getElementById('accept-cookies'),
  contactForm: document.getElementById('contact-form')
};

// Utility Functions
const utils = {
  formatCurrency: (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  },

  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  showNotification: (message, type = 'success') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? 'var(--color-primary)' : 'var(--color-secondary)'};
      color: var(--color-white);
      padding: var(--spacing-md) var(--spacing-lg);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      z-index: var(--z-tooltip);
      transform: translateX(100%);
      transition: transform var(--transition-normal);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
};

// Cart Management
const cartManager = {
  addToCart: (product, size = 'M', quantity = 1) => {
    const existingItem = cart.find(item => 
      item.id === product.id && item.size === size
    );
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: size,
        quantity: quantity,
        maxStock: product.stock || 10
      });
    }
    
    cartManager.saveCart();
    cartManager.updateCartCount();
    utils.showNotification(`${product.name} agregado al carrito`);
  },

  removeFromCart: (productId, size) => {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    cartManager.saveCart();
    cartManager.updateCartCount();
    cartManager.renderCart();
  },

  updateQuantity: (productId, size, quantity) => {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
      if (quantity <= 0) {
        cartManager.removeFromCart(productId, size);
      } else {
        item.quantity = Math.min(quantity, item.maxStock);
        cartManager.saveCart();
        cartManager.updateCartCount();
        cartManager.renderCart();
      }
    }
  },

  clearCart: () => {
    cart = [];
    cartManager.saveCart();
    cartManager.updateCartCount();
    cartManager.renderCart();
  },

  saveCart: () => {
    localStorage.setItem('greenwear-cart', JSON.stringify(cart));
  },

  updateCartCount: () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
  },

  renderCart: () => {
    if (cart.length === 0) {
      elements.cartContent.innerHTML = `
        <div class="empty-cart">
          <div class="empty-icon">🛒</div>
          <h3>Tu carrito está vacío</h3>
          <p>Agrega algunos productos para comenzar</p>
          <button class="btn btn-primary" onclick="hideCart()">
            Continuar Comprando
          </button>
        </div>
      `;
      return;
    }

    const cartHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p>Talla: ${item.size}</p>
          <div class="cart-item-price">
            ${utils.formatCurrency(item.price)}
          </div>
        </div>
        <div class="cart-item-controls">
          <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.id}', '${item.size}', ${item.quantity - 1})">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.id}', '${item.size}', ${item.quantity + 1})">+</button>
          <button class="remove-btn" onclick="cartManager.removeFromCart('${item.id}', '${item.size}')">×</button>
        </div>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    elements.cartContent.innerHTML = `
      <div class="cart-items">
        ${cartHTML}
      </div>
      <div class="cart-summary">
        <div class="cart-total">
          <h3>Total: ${utils.formatCurrency(total)}</h3>
        </div>
        <div class="cart-actions">
          <button class="btn btn-secondary" onclick="cartManager.clearCart()">
            Vaciar Carrito
          </button>
          <button class="btn btn-primary" onclick="checkout()">
            Proceder al Pago
          </button>
        </div>
      </div>
    `;
  }
};

// Product Management
const productManager = {
  loadProducts: async () => {
    try {
      const response = await fetch('data/products.json');
      products = await response.json();
      filteredProducts = [...products];
      productManager.renderProducts();
      productManager.renderFeaturedProducts();
    } catch (error) {
      console.error('Error loading products:', error);
      utils.showNotification('Error al cargar los productos', 'error');
    }
  },

  renderProducts: () => {
    if (filteredProducts.length === 0) {
      elements.productsGrid.innerHTML = `
        <div class="no-products">
          <div class="no-products-icon">🔍</div>
          <h3>No se encontraron productos</h3>
          <p>Intenta ajustar los filtros para ver más resultados</p>
        </div>
      `;
      return;
    }

    const productsHTML = filteredProducts.map(product => `
      <div class="product-card" data-category="${product.category}">
        <div class="product-image magnify-container">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-overlay">
            <button class="btn btn-primary" onclick="productManager.showProductDetails('${product.id}')">
              Ver Detalles
            </button>
          </div>
        </div>
        <div class="product-content">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-price">
            <span class="price">${utils.formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="original-price">${utils.formatCurrency(product.originalPrice)}</span>` : ''}
          </div>
          <div class="product-badges">
            ${product.badges ? product.badges.map(badge => `<span class="product-badge">${badge}</span>`).join('') : ''}
          </div>
          <div class="product-actions">
            <button class="btn btn-primary" onclick="cartManager.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
              Agregar al Carrito
            </button>
          </div>
        </div>
      </div>
    `).join('');

    elements.productsGrid.innerHTML = productsHTML;
    elements.productsCount.textContent = `${filteredProducts.length} productos`;
    
    magnifyEffect.init();
  },

  renderFeaturedProducts: () => {
    const featured = products.filter(product => product.featured).slice(0, 6);
    const featuredHTML = featured.map(product => `
      <div class="product-card" data-category="${product.category}">
        <div class="product-image magnify-container">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-overlay">
            <button class="btn btn-primary" onclick="productManager.showProductDetails('${product.id}')">
              Ver Detalles
            </button>
          </div>
        </div>
        <div class="product-content">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-price">
            <span class="price">${utils.formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="original-price">${utils.formatCurrency(product.originalPrice)}</span>` : ''}
          </div>
          <div class="product-badges">
            ${product.badges ? product.badges.map(badge => `<span class="product-badge">${badge}</span>`).join('') : ''}
          </div>
          <div class="product-actions">
            <button class="btn btn-primary" onclick="cartManager.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
              Agregar al Carrito
            </button>
          </div>
        </div>
      </div>
    `).join('');

    elements.featuredProducts.innerHTML = featuredHTML;
    magnifyEffect.init();
  },

  showProductDetails: (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="closeProductModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeProductModal()">×</button>
        <div class="product-details">
          <div class="product-image magnify-container">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="product-info">
            <h2>${product.name}</h2>
            <p class="product-description">${product.description}</p>
            <div class="product-price">
              <span class="price">${utils.formatCurrency(product.price)}</span>
              ${product.originalPrice ? `<span class="original-price">${utils.formatCurrency(product.originalPrice)}</span>` : ''}
            </div>
            <div class="product-sizes">
              <h4>Selecciona tu talla:</h4>
              <div class="size-options">
                ${['XS', 'S', 'M', 'L', 'XL'].map(size => `
                  <button class="size-btn" data-size="${size}">${size}</button>
                `).join('')}
              </div>
            </div>
            <div class="product-actions">
              <button class="btn btn-primary" onclick="addToCartFromModal('${product.id}')">
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    magnifyEffect.init();
    
    modal.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }
};

// Filter Management
const filterManager = {
  init: () => {
    document.querySelectorAll('input[name="category"]').forEach(checkbox => {
      checkbox.addEventListener('change', filterManager.applyFilters);
    });

    document.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('active');
        filterManager.applyFilters();
      });
    });

    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');

    if (priceMin && priceMax) {
      [priceMin, priceMax].forEach(slider => {
        slider.addEventListener('input', filterManager.updatePriceLabels);
        slider.addEventListener('change', filterManager.applyFilters);
      });
    }

    if (elements.sortSelect) {
      elements.sortSelect.addEventListener('change', filterManager.applySorting);
    }

    if (elements.clearFilters) {
      elements.clearFilters.addEventListener('click', filterManager.clearFilters);
    }
  },

  applyFilters: () => {
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
      .map(cb => cb.value);
    
    const selectedSizes = Array.from(document.querySelectorAll('.size-btn.active'))
      .map(btn => btn.dataset.size);
    
    const minPrice = parseInt(document.getElementById('price-min')?.value || 0);
    const maxPrice = parseInt(document.getElementById('price-max')?.value || 200);

    filteredProducts = products.filter(product => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }

      if (selectedSizes.length > 0 && !selectedSizes.some(size => product.sizes?.includes(size))) {
        return false;
      }

      if (product.price < minPrice || product.price > maxPrice) {
        return false;
      }

      return true;
    });

    productManager.renderProducts();
  },

  updatePriceLabels: () => {
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    const priceMinLabel = document.getElementById('price-min-label');
    const priceMaxLabel = document.getElementById('price-max-label');

    if (priceMin && priceMax && priceMinLabel && priceMaxLabel) {
      priceMinLabel.textContent = `$${parseInt(priceMin.value).toLocaleString('es-CO')}`;
      priceMaxLabel.textContent = `$${parseInt(priceMax.value).toLocaleString('es-CO')}`;
    }
  },

  applySorting: () => {
    const sortBy = elements.sortSelect.value;
    
    switch (sortBy) {
      case 'precio-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'precio-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'novedad':
        filteredProducts.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      default:
        break;
    }

    productManager.renderProducts();
  },

  clearFilters: () => {
    document.querySelectorAll('input[name="category"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
    
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    if (priceMin) priceMin.value = 0;
    if (priceMax) priceMax.value = 900000;
    
    if (elements.sortSelect) elements.sortSelect.value = 'relevancia';
    
    filteredProducts = [...products];
    productManager.renderProducts();
  }
};

// Navigation Management
const navigation = {
  init: () => {
    document.addEventListener('click', (e) => {
      if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        navigation.scrollToSection(targetId);
        navigation.updateActiveLink(e.target);
      }
    });

    if (elements.backToTop) {
      elements.backToTop.addEventListener('click', () => {
        navigation.scrollToSection('inicio');
      });
    }

    window.addEventListener('scroll', utils.debounce(navigation.handleScroll, 10));
  },

  scrollToSection: (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const offsetTop = section.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  },

  updateActiveLink: (clickedLink) => {
    elements.navLinks.forEach(link => link.classList.remove('active'));
    clickedLink.classList.add('active');
  },

  handleScroll: () => {
    const scrollTop = window.pageYOffset;
    
    if (scrollTop > 100) {
      elements.navbar.classList.add('scrolled');
    } else {
      elements.navbar.classList.remove('scrolled');
    }

    if (scrollTop > 500) {
      elements.backToTop.classList.add('show');
    } else {
      elements.backToTop.classList.remove('show');
    }
  }
};

// Magnify Effect
const magnifyEffect = {
  init: () => {
    document.addEventListener('mouseover', (e) => {
      if (e.target.matches('.product-image img, .collection-image img')) {
        magnifyEffect.addMagnifyEffect(e.target);
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.matches('.product-image img, .collection-image img')) {
        magnifyEffect.removeMagnifyEffect(e.target);
      }
    });

    document.addEventListener('mousemove', (e) => {
      if (e.target.matches('.product-image img, .collection-image img')) {
        magnifyEffect.updateMagnifyLens(e);
      }
    });
  },

  addMagnifyEffect: (img) => {
    if (img.parentElement.classList.contains('magnify-container')) return;

    const container = document.createElement('div');
    container.className = 'magnify-container';
    container.style.cssText = `
      position: relative;
      overflow: hidden;
      cursor: crosshair;
    `;

    const lens = document.createElement('div');
    lens.className = 'magnify-lens';
    lens.style.cssText = `
      position: absolute;
      width: 100px;
      height: 100px;
      border: 2px solid var(--color-primary);
      border-radius: 50%;
      background-color: rgba(0, 255, 136, 0.1);
      pointer-events: none;
      opacity: 0;
      transform: scale(0);
      transition: all var(--transition-fast);
      z-index: var(--z-tooltip);
    `;

    img.parentNode.insertBefore(container, img);
    container.appendChild(img);
    container.appendChild(lens);
  },

  removeMagnifyEffect: (img) => {
    const container = img.parentElement;
    if (container.classList.contains('magnify-container')) {
      container.parentNode.insertBefore(img, container);
      container.parentNode.removeChild(container);
    }
  },

  updateMagnifyLens: (e) => {
    const img = e.target;
    const container = img.parentElement;
    const lens = container.querySelector('.magnify-lens');
    
    if (!lens) return;

    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    lens.style.left = `${x - 50}px`;
    lens.style.top = `${y - 50}px`;
    lens.style.opacity = '1';
    lens.style.transform = 'scale(1)';
  }
};

// Form Management
const formManager = {
  init: () => {
    if (elements.contactForm) {
      elements.contactForm.addEventListener('submit', formManager.handleContactForm);
    }
  },

  handleContactForm: (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    if (!data.name || !data.email || !data.message) {
      utils.showNotification('Por favor completa todos los campos', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      utils.showNotification('Por favor ingresa un email válido', 'error');
      return;
    }

    // Submit to Formspree
    fetch('https://formspree.io/f/xwprbdep', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        utils.showNotification('Mensaje enviado correctamente. Te contactaremos pronto.');
        e.target.reset();
      } else {
        throw new Error('Error en el envío');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      utils.showNotification('Hubo un error al enviar el mensaje. Por favor inténtalo de nuevo.', 'error');
    });
  }
};

// Cookie Management
const cookieManager = {
  init: () => {
    if (!localStorage.getItem('cookies-accepted')) {
      elements.cookieBanner.classList.add('show');
    }

    if (elements.acceptCookies) {
      elements.acceptCookies.addEventListener('click', cookieManager.acceptCookies);
    }
  },

  acceptCookies: () => {
    localStorage.setItem('cookies-accepted', 'true');
    elements.cookieBanner.classList.remove('show');
  }
};

// Cart UI Management
const cartUI = {
  showCart: () => {
    cartManager.renderCart();
    elements.cartSection.style.display = 'block';
    elements.cartSection.classList.add('show');
    document.body.style.overflow = 'hidden';
  },

  hideCart: () => {
    elements.cartSection.classList.remove('show');
    setTimeout(() => {
      elements.cartSection.style.display = 'none';
      document.body.style.overflow = 'auto';
    }, 300);
  }
};

// Event Listeners
const eventListeners = {
  init: () => {
    navigation.init();

    if (elements.cartBtn) {
      elements.cartBtn.addEventListener('click', cartUI.showCart);
    }

    if (elements.menuToggle) {
      elements.menuToggle.addEventListener('click', () => {
        elements.navMenu.classList.toggle('active');
      });
    }

    document.addEventListener('click', (e) => {
      if (e.target === elements.cartSection) {
        cartUI.hideCart();
      }
    });

    formManager.init();
    cookieManager.init();
    filterManager.init();
    magnifyEffect.init();
  }
};

// Global Functions
function showCart() {
  cartUI.showCart();
}

function hideCart() {
  cartUI.hideCart();
}

function scrollToSection(sectionId) {
  navigation.scrollToSection(sectionId);
}

function addToCartFromModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const selectedSize = document.querySelector('.size-btn.active')?.dataset.size || 'M';
  cartManager.addToCart(product, selectedSize);
  closeProductModal();
}

function closeProductModal() {
  const modal = document.querySelector('.product-modal');
  if (modal) {
    modal.remove();
  }
}

function checkout() {
  if (cart.length === 0) {
    utils.showNotification('Tu carrito está vacío', 'error');
    return;
  }

  utils.showNotification('Redirigiendo al proceso de pago...');
  
  setTimeout(() => {
    utils.showNotification('¡Gracias por tu compra! Tu pedido ha sido procesado.');
    cartManager.clearCart();
    cartUI.hideCart();
  }, 2000);
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  eventListeners.init();
  productManager.loadProducts();
  cartManager.updateCartCount();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('Service Worker registered'))
      .catch(err => console.log('Service Worker registration failed:', err));
  }
});

// PWA Installation
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  
  const installBanner = document.createElement('div');
  installBanner.className = 'install-banner';
  installBanner.innerHTML = `
    <div class="install-content">
      <span>📱 Instalar GreenWear App</span>
      <button onclick="installApp()" class="btn btn-primary">Instalar</button>
      <button onclick="this.parentElement.parentElement.remove()" class="btn btn-secondary">×</button>
    </div>
  `;
  installBanner.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    right: 20px;
    background: var(--color-white);
    border: 2px solid var(--color-primary);
    border-radius: var(--radius-lg);
    padding: var(--spacing-md);
    box-shadow: var(--shadow-lg);
    z-index: var(--z-fixed);
  `;
  
  document.body.appendChild(installBanner);
});

function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      }
      deferredPrompt = null;
    });
  }
}

// Accessibility
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (elements.cartSection.classList.contains('show')) {
      cartUI.hideCart();
    }
    
    const modal = document.querySelector('.product-modal');
    if (modal) {
      closeProductModal();
    }
  }
});

// Error Handling
window.addEventListener('error', (e) => {
  console.error('JavaScript error:', e.error);
  utils.showNotification('Ha ocurrido un error. Por favor recarga la página.', 'error');
});

