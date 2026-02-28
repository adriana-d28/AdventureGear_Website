// external.js

(function () { // Everything is inside a function
  // Get all the buttons from '.btn-group' and get all elements marked as '.filter-btn' and make them an Array:
  const filterContainer = document.querySelector('.btn-group');
  const filterButtons = Array.from(filterContainer.querySelectorAll('.filter-btns'));

  // Get all elements marked as '.product-card' and make them an Array:
  const products = Array.from(document.querySelectorAll('.product-card'));

  // Function that applies the filter depending on the category selected (active):
  function applyFilterCategory(activeCategory) {
    // if category selected is 'all', it shows all the products:
    if (activeCategory === 'all') {
      products.forEach(p => {
        p.style.display = '';
        p.classList.remove('hidden'); 
      });
      return;
    }

    // For each product 'p' it checks the attribute 'data-category', if it belongs to the category selected, then the product will be displayed:
    products.forEach(p => {
      const category = p.getAttribute('data-category');
      if (category === activeCategory) {
        p.style.display = '';
        p.classList.remove('hidden');
      } else { // if it doesn't belong to the category selected, then it will be hidden.
        p.style.display = 'none';
        p.classList.add('hidden');
      }
    });
  }

  // function to modify the buttons' appearance:
  function modifyButtons(ativo) {
    filterButtons.forEach(btn => {
      const category = btn.getAttribute('data-category');
      if (category === ativo) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  // setting up the click events in the buttons:
  function setupEventListeners() {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => { // for each button add an event 'click'
        const category = btn.getAttribute('data-category'); // when clicked, it should check 'data-category'
        applyFilterCategory(category); 					// and apply 'applyFilterCategory' and 'modifyButtons'
        modifyButtons(category);
      });
    });
  }

  // initialize all the functions applied above:
  function init() {
    setupEventListeners();
    applyFilterCategory('all'); 
    modifyButtons('all');
  }

  // initialize javascript when the DOM is ready (HTML is all loaded):
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* =============================== REFERENCES ===============================================

1 - Content based in:				
1.1 - JavaScript and Bootstrap Tutorials from https://www.w3schools.com/
1.2 - Bootstrap Docs https://getbootstrap.com/docs
1.3 - Web Development Course from https://www.udemy.com/course/web-completo/
1.4 - Class notes

============================================================================================= */