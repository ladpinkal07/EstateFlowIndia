/* ============================================================
   MAIN.JS — Indian Luxury Property Grid Rendering, Filtering & UI
   ============================================================ */

const EstateFlowApp = (function ($) {
  'use strict';

  let propertyModal = null;
  let currentCategory = 'all';

  /**
   * Initialize Bootstrap modal instance
   */
  function initModal() {
    const modalEl = document.getElementById('propertyModal');
    if (modalEl) {
      propertyModal = new bootstrap.Modal(modalEl);
    }
  }

  /**
   * Build HTML for a single property card
   * @param {Object} property
   * @param {number} index
   * @returns {string}
   */
  function buildPropertyCard(property, index) {
    const badgeHtml = property.badge
      ? '<span class="property-badge"><i class="bi bi-patch-check-fill me-1"></i>' + property.badge + '</span>'
      : '';

    // Fallback image in case network or external link has an issue
    const fallbackImg = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80";

    return (
      '<div class="col-md-6 col-lg-4">' +
        '<article class="property-card animate-on-scroll property-card-enter" ' +
          'style="--stagger-index: ' + index + ';" ' +
          'data-property-id="' + property.id + '">' +
          '<div class="property-image-wrap">' +
            '<img src="' + property.image + '" alt="' + property.title + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallbackImg + '\';">' +
            badgeHtml +
            '<div class="property-overlay-actions">' +
              '<button class="btn-quick-view btn-view-details" data-id="' + property.id + '" title="Quick View">' +
                '<i class="bi bi-eye"></i>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="property-body">' +
            '<div class="d-flex justify-content-between align-items-baseline mb-1">' +
              '<p class="property-price">' + formatPrice(property.price) + '</p>' +
              '<span class="property-type-pill">' + property.type + '</span>' +
            '</div>' +
            '<p class="property-location"><i class="bi bi-geo-alt-fill text-accent"></i> ' + property.location + '</p>' +
            '<h3 class="property-title">' + property.title + '</h3>' +
            '<p class="property-desc">' + property.description + '</p>' +
            '<div class="property-meta">' +
              '<span><i class="bi bi-door-open"></i> ' + property.bedrooms + ' Beds</span>' +
              '<span><i class="bi bi-droplet"></i> ' + property.bathrooms + ' Baths</span>' +
              '<span><i class="bi bi-arrows-angle-expand"></i> ' + property.sqft.toLocaleString('en-IN') + ' sq.ft</span>' +
            '</div>' +
            '<div class="property-actions">' +
              '<button class="btn btn-primary btn-view-details" data-id="' + property.id + '">' +
                '<i class="bi bi-info-circle me-1"></i> View Details' +
              '</button>' +
              '<a href="https://wa.me/919999988888?text=Hello%20EstateFlow%20India,%20I%20am%20interested%20in%20' + encodeURIComponent(property.title) + '%20(' + encodeURIComponent(property.location) + ')" target="_blank" rel="noopener noreferrer" class="btn btn-outline-whatsapp">' +
                '<i class="bi bi-whatsapp"></i> Enquire' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  /**
   * Render property grid
   * @param {Array} properties
   * @param {Object} filters
   */
  function renderProperties(properties, filters) {
    const $grid = $('#propertyGrid');
    const $message = $('#filterMessage');

    let filtered = properties;

    if (filters) {
      filtered = properties.filter(function (p) {
        if (filters.category && filters.category !== 'all' && p.category && p.category !== filters.category) return false;
        if (filters.location && p.city.toLowerCase() !== filters.location.toLowerCase()) return false;
        if (filters.type && p.type.toLowerCase() !== filters.type.toLowerCase()) return false;
        if (filters.maxPrice && p.price > filters.maxPrice) return false;
        return true;
      });
    }

    // Update filter message
    if (filters && (filters.location || filters.type || filters.maxPrice || (filters.category && filters.category !== 'all'))) {
      const parts = [];
      if (filters.location) parts.push(filters.location);
      if (filters.type) parts.push(filters.type);
      if (filters.maxPrice) parts.push('up to ' + formatPrice(filters.maxPrice));
      if (filters.category && filters.category !== 'all') parts.push(filters.category.toUpperCase());

      $message
        .removeClass('d-none')
        .html('Showing <strong>' + filtered.length + '</strong> luxury properties' +
          (parts.length ? ' in: <span class="filter-highlight">' + parts.join(', ') + '</span>' : '') +
          ' &mdash; <a href="#" id="clearFilters" class="btn-clear-filter"><i class="bi bi-arrow-counterclockwise"></i> Clear filters</a>');
    } else {
      $message.addClass('d-none');
    }

    // Render cards
    if (filtered.length === 0) {
      $grid.html(
        '<div class="col-12 text-center py-5 no-results-box">' +
          '<i class="bi bi-building-x text-muted display-4 mb-3 d-block"></i>' +
          '<h4 class="mb-2">No Matching Properties Found</h4>' +
          '<p class="text-muted mb-4">Try broadening your search or resetting filters to explore all luxury homes.</p>' +
          '<button class="btn btn-primary" id="btnResetSearch"><i class="bi bi-arrow-repeat me-1"></i> Show All Properties</button>' +
        '</div>'
      );
      return;
    }

    const html = filtered.map(function (p, i) {
      return buildPropertyCard(p, i);
    }).join('');

    $grid.html(html);

    // Show cards smoothly
    if (filters && (filters.location || filters.type || filters.maxPrice)) {
      $grid.find('.animate-on-scroll').addClass('is-visible');
    } else {
      Animations.observeNewCards($grid[0]);
    }
  }

  /**
   * Open property detail modal
   * @param {number} propertyId
   */
  function openPropertyModal(propertyId) {
    const property = PROPERTIES.find(function (p) {
      return p.id === propertyId;
    });

    if (!property || !propertyModal) return;

    const modalBody = document.getElementById('propertyModalBody');
    document.getElementById('propertyModalLabel').innerHTML =
      '<i class="bi bi-gem text-accent me-2"></i>' + property.title;

    const fallbackImg = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80";

    modalBody.innerHTML =
      '<div class="modal-img-container">' +
        '<img src="' + property.image + '" alt="' + property.title + '" onerror="this.onerror=null;this.src=\'' + fallbackImg + '\';" class="img-fluid">' +
        (property.badge ? '<span class="property-badge modal-badge">' + property.badge + '</span>' : '') +
      '</div>' +
      '<div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-3 mb-2">' +
        '<p class="property-price fs-3 mb-0">' + formatPrice(property.price) + ' <span class="fs-6 text-muted font-monospace fw-normal">(' + formatFullINR(property.price) + ')</span></p>' +
        '<span class="badge bg-dark-subtle text-dark border px-3 py-2">' + property.type + ' • ' + property.city + '</span>' +
      '</div>' +
      '<p class="property-location mb-3 text-muted"><i class="bi bi-geo-alt-fill text-accent"></i> ' + property.location + '</p>' +
      '<p class="lead-text mb-4">' + property.description + '</p>' +
      '<div class="modal-detail-grid">' +
        '<div class="modal-detail-item"><i class="bi bi-door-open text-accent fs-5"></i><strong>' + property.bedrooms + ' BHK</strong><span>Bedrooms</span></div>' +
        '<div class="modal-detail-item"><i class="bi bi-droplet text-accent fs-5"></i><strong>' + property.bathrooms + '</strong><span>Bathrooms</span></div>' +
        '<div class="modal-detail-item"><i class="bi bi-arrows-angle-expand text-accent fs-5"></i><strong>' + property.sqft.toLocaleString('en-IN') + '</strong><span>Super Built-up (sq.ft)</span></div>' +
      '</div>' +
      '<div class="property-amenities mt-3 pt-3 border-top">' +
        '<h6 class="text-uppercase tracking-wide text-muted fs-7 mb-2">Key Highlights & Amenities</h6>' +
        '<div class="d-flex flex-wrap gap-2">' +
          '<span class="amenity-tag"><i class="bi bi-shield-check text-accent"></i> 100% Clear Title & RERA Verified</span>' +
          '<span class="amenity-tag"><i class="bi bi-ev-front text-accent"></i> EV Fast Charging</span>' +
          '<span class="amenity-tag"><i class="bi bi-water text-accent"></i> Club & Pool Access</span>' +
          '<span class="amenity-tag"><i class="bi bi-fingerprint text-accent"></i> Biometric Smart Security</span>' +
        '</div>' +
      '</div>';

    // Update modal CTA with pre-filled WhatsApp link and phone link
    const $modalFooter = $('#propertyModal .modal-footer');
    $modalFooter.html(
      '<button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button>' +
      '<a href="tel:+919999988888" class="btn btn-outline-dark"><i class="bi bi-telephone-fill me-1"></i> Call Specialist</a>' +
      '<a href="https://wa.me/919999988888?text=Hello%20EstateFlow%20India,%20I%20want%20to%20schedule%20a%20private%20tour%20for%20' + encodeURIComponent(property.title) + '%20in%20' + encodeURIComponent(property.location) + '" target="_blank" class="btn btn-primary"><i class="bi bi-whatsapp me-1"></i> Schedule VIP Tour</a>'
    );

    propertyModal.show();
  }

  /**
   * Bind event handlers
   */
  function bindEvents() {
    // View Details button
    $(document).on('click', '.btn-view-details', function () {
      const id = parseInt($(this).data('id'), 10);
      openPropertyModal(id);
    });

    // Clear filters link & reset button
    $(document).on('click', '#clearFilters, #btnResetSearch', function (e) {
      e.preventDefault();
      $('#searchLocation, #searchType, #searchPrice').val('');
      $('.search-tab-btn').removeClass('active');
      $('.search-tab-btn[data-tab="all"]').addClass('active');
      currentCategory = 'all';
      renderProperties(PROPERTIES);
    });

    // City Quick Filter Pills
    $(document).on('click', '.city-filter-btn', function () {
      $('.city-filter-btn').removeClass('active');
      $(this).addClass('active');
      const city = $(this).data('city');
      if (city === 'all') {
        renderProperties(PROPERTIES);
      } else {
        renderProperties(PROPERTIES, { location: city });
      }
    });

    // Hero Search Tabs (Buy / Rent / Commercial)
    $(document).on('click', '.search-tab-btn', function () {
      $('.search-tab-btn').removeClass('active');
      $(this).addClass('active');
      currentCategory = $(this).data('tab');
    });
  }

  /**
   * Handle search filter callback
   */
  function handleSearch(filters) {
    if (currentCategory && currentCategory !== 'all') {
      filters.category = currentCategory;
    }
    renderProperties(PROPERTIES, filters);
  }

  /**
   * App entry point
   */
  function init() {
    initModal();
    renderProperties(PROPERTIES);
    bindEvents();

    Animations.init();
    FormHandling.init(handleSearch);
  }

  return {
    init: init
  };
})(jQuery);

$(document).ready(function () {
  EstateFlowApp.init();
});
