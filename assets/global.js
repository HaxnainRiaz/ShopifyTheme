class MenuDrawer extends HTMLElement {
  constructor() {
    super();
    this.mainDetailsToggle = this.querySelector('details');
    
    if (navigator.platform === 'iPhone') {
      document.addEventListener('touchstart', this.handleTouchStart.bind(this), {passive: true});
    }
    
    this.addEventListener('keyup', this.onKeyUp.bind(this));
    this.addEventListener('focusout', this.onFocusOut.bind(this));
    this.bindEvents();
  }

  bindEvents() {
    this.querySelectorAll('summary').forEach(summary => {
      summary.addEventListener('click', this.onSummaryClick.bind(this));
      summary.parentElement.addEventListener('mouseover', this.onMouseOver.bind(this));
    });
    
    this.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', this.onCloseButtonClick.bind(this));
    });
  }

  onKeyUp(event) {
    if(event.code.toUpperCase() !== 'ESCAPE') return;
    
    const openDetailsElement = event.target.closest('details[open]');
    if(!openDetailsElement) return;
    
    openDetailsElement === this.mainDetailsToggle 
      ? this.closeMenuDrawer(event, this.mainDetailsToggle.querySelector('summary'))
      : this.closeSubmenu(openDetailsElement);
  }

  onSummaryClick(event) {
    const summaryElement = event.currentTarget;
    const detailsElement = summaryElement.parentNode;
    const parentMenuElement = detailsElement.closest('.has-submenu');
    const isOpen = detailsElement.hasAttribute('open');
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function addTrapFocus() {
      trapFocus(summaryElement.nextElementSibling, detailsElement.querySelector('button'));
      summaryElement.nextElementSibling.removeEventListener('transitionend', addTrapFocus);
    }

    if (detailsElement === this.mainDetailsToggle) {
      if(isOpen) event.preventDefault();
      isOpen ? this.closeMenuDrawer(event, summaryElement) : this.openMenuDrawer(summaryElement);
      
      if (window.matchMedia('(max-width: 990px)').matches) {
        document.documentElement.style.setProperty('--viewport-height', `${window.innerHeight}px`);
      }
    } else {
      setTimeout(() => {
        detailsElement.classList.add('menu-opening');
        summaryElement.setAttribute('aria-expanded', true);
        parentMenuElement && parentMenuElement.classList.add('submenu-open');
        !reducedMotion || reducedMotion.matches 
          ? addTrapFocus()
          : summaryElement.nextElementSibling.addEventListener('transitionend', addTrapFocus);
      }, 100);
    }
  }

  openMenuDrawer(summaryElement) {
    setTimeout(() => {
      this.mainDetailsToggle.classList.add('menu-drawer-container--animate');
    });
    this.mainDetailsToggle.setAttribute('open', '');
    summaryElement.setAttribute('aria-expanded', true);
    trapFocus(this.mainDetailsToggle, summaryElement);
    document.body.classList.add(`overflow-hidden-${this.mainDetailsToggle.id}`);
  }

  closeMenuDrawer(event, elementToFocus = false) {
    if (event === undefined) return;

    this.mainDetailsToggle.classList.remove('menu-drawer-container--animate');
    this.mainDetailsToggle.removeAttribute('open');
    this.querySelectorAll('details').forEach(details => {
      details.removeAttribute('open');
      details.classList.remove('menu-opening');
    });
    this.querySelectorAll('.submenu-open').forEach(submenu => {
      submenu.classList.remove('submenu-open');
    });
    document.body.classList.remove(`overflow-hidden-${this.mainDetailsToggle.id}`);
    removeTrapFocus(elementToFocus);
    this.closeAnimation(this.mainDetailsToggle);
    
    if (event instanceof KeyboardEvent) elementToFocus?.setAttribute('aria-expanded', 'false');
  }

  onFocusOut() {
    setTimeout(() => {
      if (this.mainDetailsToggle.hasAttribute('open') && !this.mainDetailsToggle.contains(document.activeElement)) this.closeMenuDrawer();
    });
  }

  onCloseButtonClick(event) {
    const detailsElement = event.currentTarget.closest('details');
    this.closeSubmenu(detailsElement);
  }

  closeSubmenu(detailsElement) {
    const parentMenu = detailsElement.closest('.submenu-open');
    parentMenu && parentMenu.classList.remove('submenu-open');
    detailsElement.classList.remove('menu-opening');
    detailsElement.querySelector('summary').setAttribute('aria-expanded', false);
    removeTrapFocus(detailsElement.querySelector('summary'));
    this.closeAnimation(detailsElement);
  }

  closeAnimation(detailsElement) {
    let animationStart;

    const handleAnimation = (time) => {
      if (animationStart === undefined) {
        animationStart = time;
      }

      const elapsedTime = time - animationStart;

      if (elapsedTime < 400) {
        window.requestAnimationFrame(handleAnimation);
      } else {
        detailsElement.removeAttribute('open');
        if (detailsElement.closest('details[open]')) {
          trapFocus(detailsElement.closest('details[open]'), detailsElement.querySelector('summary'));
        }
      }
    };

    window.requestAnimationFrame(handleAnimation);
  }

  onMouseOver(event) {
    const summaryElement = event.currentTarget.querySelector('summary');
    if (!summaryElement) return;
    
    if (window.matchMedia('(min-width: 990px)').matches) {
      this.openSubmenu(summaryElement);
    }
  }

  openSubmenu(summaryElement) {
    const detailsElement = summaryElement.parentNode;
    const parentMenu = detailsElement.closest('.has-submenu');
    const isOpen = detailsElement.hasAttribute('open');

    if (!isOpen) {
      setTimeout(() => {
        detailsElement.classList.add('menu-opening');
        summaryElement.setAttribute('aria-expanded', true);
        parentMenu && parentMenu.classList.add('submenu-open');
        trapFocus(detailsElement, summaryElement);
      }, 100);
    }
  }

  handleTouchStart() {
    this.querySelectorAll('.has-submenu').forEach(menuItem => {
      menuItem.addEventListener('touchstart', (event) => {
        if (window.matchMedia('(min-width: 990px)').matches) return;
        event.preventDefault();
        const summaryElement = menuItem.querySelector('summary');
        if (summaryElement) this.onSummaryClick(event);
      });
    });
  }
}

customElements.define('menu-drawer', MenuDrawer);

function trapFocus(container, elementToFocus = container) {
  var elements = getFocusableElements(container);
  var first = elements[0];
  var last = elements[elements.length - 1];

  removeTrapFocus();

  container.setAttribute('tabindex', '-1');
  container.focus();

  var trapFocusHandler = function(evt) {
    if (evt.target !== container && evt.target !== last && evt.target !== first) return;

    if (evt.shiftKey) {
      if (evt.target === first) {
        evt.preventDefault();
        last.focus();
      }
    } else {
      if (evt.target === last) {
        evt.preventDefault();
        first.focus();
      }
    }
  };

  container.addEventListener('keydown', trapFocusHandler);

  container.dataset.trapFocusHandler = trapFocusHandler;
}

function removeTrapFocus(elementToFocus = null) {
  document.querySelectorAll('[data-trap-focus-handler]').forEach((focusContainer) => {
    focusContainer.removeEventListener('keydown', focusContainer.dataset.trapFocusHandler);
    focusContainer.removeAttribute('data-trap-focus-handler');
    focusContainer.removeAttribute('tabindex');
  });

  if (elementToFocus) elementToFocus.focus();
}

function getFocusableElements(container) {
  return Array.from(
    container.querySelectorAll(
      "summary, a[href], button:not([disabled]), [tabindex]:not([tabindex^='-']), [draggable], area, input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled]), object, embed, iframe"
    )
  );
}

