/* ============================================================
   FORM-HANDLING.JS — Contact form & Indian Luxury Search handler
   ============================================================ */

const FormHandling = (function ($) {
  'use strict';

  /**
   * Contact Form Handler
   */
  function initContactForm() {
    const $form = $('#contactForm');
    const $feedback = $('#formFeedback');

    $form.on('submit', function (e) {
      e.preventDefault();

      const formData = {
        name: $('#contactName').val().trim(),
        email: $('#contactEmail').val().trim(),
        phone: $('#contactPhone').val().trim(),
        interest: $('#contactInterest').val(),
        city: $('#contactCity').val(),
        message: $('#contactMessage').val().trim(),
        submittedAt: new Date().toISOString()
      };

      // Validation
      if (!formData.name || !formData.email || !formData.message) {
        showFeedback($feedback, 'Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(formData.email)) {
        showFeedback($feedback, 'Please enter a valid email address.', 'error');
        return;
      }

      if (formData.phone && !isValidIndianPhone(formData.phone)) {
        showFeedback($feedback, 'Please enter a valid 10-digit mobile number or standard Indian contact format.', 'error');
        return;
      }

      // Simulate form submission
      const $submitBtn = $form.find('button[type="submit"]');
      const originalHtml = $submitBtn.html();

      $submitBtn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span> Connecting Advisor...');

      setTimeout(function () {
        console.log('Indian Luxury Real Estate Inquiry:', formData);

        showFeedback(
          $feedback,
          'Namaste ' + formData.name + '! Your inquiry has been assigned to our Senior Private Wealth & Luxury Property Advisor in Mumbai. We will connect with you via Call/WhatsApp shortly.',
          'success'
        );

        $form[0].reset();
        $submitBtn.prop('disabled', false).html(originalHtml);
      }, 1000);
    });
  }

  /**
   * Hero Search Form Handler
   */
  function initSearchForm(onSearch) {
    const $form = $('#heroSearchForm');

    $form.on('submit', function (e) {
      e.preventDefault();

      const filters = {
        location: $('#searchLocation').val(),
        type: $('#searchType').val(),
        maxPrice: $('#searchPrice').val() ? parseInt($('#searchPrice').val(), 10) : null
      };

      if (typeof onSearch === 'function') {
        onSearch(filters);
      }

      // Smooth scroll to property grid
      $('html, body').animate(
        { scrollTop: $('#properties').offset().top - 80 },
        600
      );
    });
  }

  /**
   * Display feedback message
   */
  function showFeedback($el, message, type) {
    $el
      .removeClass('d-none success error')
      .addClass(type)
      .html('<i class="bi ' + (type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill') + ' me-2"></i>' + message);

    if (type === 'success') {
      setTimeout(function () {
        $el.addClass('d-none');
      }, 8000);
    }
  }

  /**
   * Email validation
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Indian Phone validation
   */
  function isValidIndianPhone(phone) {
    const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
    // Check 10 digits or 91 + 10 digits
    return /^(?:91)?[6-9]\d{9}$/.test(cleanPhone);
  }

  /**
   * Initialize handlers
   */
  function init(onSearch) {
    initContactForm();
    initSearchForm(onSearch);
  }

  return {
    init: init
  };
})(jQuery);
