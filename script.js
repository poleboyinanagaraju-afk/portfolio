/**
 * ============================================================================
 * PORTFOLIO WEBSITE JAVASCRIPT
 * Author: P. Nagaraju
 * Track: Aspiring AI Engineer | Python Developer
 * Description: Interactive behaviors, mobile navigation, progress animations,
 *              modal previews, form validation, and scrollspy.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. MOBILE NAVIGATION TOGGLE
  // --------------------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      const icon = navToggle.querySelector('i');
      if (icon) {
        if (isOpen) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          const icon = navToggle.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
          }
        }
      });
    });

    // Close menu on clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. STICKY NAVBAR & SCROLL-TO-TOP BUTTON
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Header background blur on scroll
    if (header) {
      if (scrollPos > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Scroll to top button visibility
    if (scrollTopBtn) {
      if (scrollPos > 350) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. SCROLLSPY (ACTIVE NAV LINK HIGHLIGHT)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const activeLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        if (activeLink) activeLink.classList.add('active');
      } else {
        if (activeLink) activeLink.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // --------------------------------------------------------------------------
  // 4. ANIMATED SKILL PROGRESS BARS (TRIGGERED ON SCROLL)
  // --------------------------------------------------------------------------
  const skillsSection = document.getElementById('skills');
  const progressFills = document.querySelectorAll('.skill-progress-fill');
  let skillsAnimated = false;

  function animateSkillBars() {
    progressFills.forEach(fill => {
      const targetWidth = fill.style.getPropertyValue('--target-width') || '70%';
      fill.style.width = targetWidth;
    });
  }

  if (skillsSection && progressFills.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
          animateSkillBars();
          skillsAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    observer.observe(skillsSection);
  } else {
    // Fallback if IntersectionObserver is unsupported
    animateSkillBars();
  }

  // --------------------------------------------------------------------------
  // 5. CONTACT FORM VALIDATION & SUBMISSION HANDLER
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const formAlert = document.getElementById('form-alert');
  const submitBtn = document.getElementById('submit-btn');

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function setFieldError(field, hasError) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      if (hasError) {
        formGroup.classList.add('has-error');
      } else {
        formGroup.classList.remove('has-error');
      }
    }
  }

  if (contactForm) {
    // Clear field errors as user types
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => {
          setFieldError(input, false);
          if (formAlert) {
            formAlert.className = 'form-alert';
            formAlert.style.display = 'none';
          }
        });
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        setFieldError(nameInput, true);
        isValid = false;
      } else {
        setFieldError(nameInput, false);
      }

      // Validate Email
      if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
        setFieldError(emailInput, true);
        isValid = false;
      } else {
        setFieldError(emailInput, false);
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        setFieldError(subjectInput, true);
        isValid = false;
      } else {
        setFieldError(subjectInput, false);
      }

      // Validate Message (minimum 10 characters)
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        setFieldError(messageInput, true);
        isValid = false;
      } else {
        setFieldError(messageInput, false);
      }

      if (!isValid) {
        showToast('Please correct the highlighted fields before sending.');
        return;
      }

      // Submit feedback simulation
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending Message...</span>';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;

        // Show friendly success alert
        if (formAlert) {
          formAlert.className = 'form-alert success';
          formAlert.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <strong>Thank you, ${escapeHTML(nameInput.value.trim())}!</strong><br>
            Your message has been captured. I look forward to connecting with you!
          `;
          formAlert.style.display = 'block';
        }

        showToast('Message sent successfully!');

        // Reset the form
        contactForm.reset();
      }, 1000);
    });
  }

  // --------------------------------------------------------------------------
  // 6. RESUME DOWNLOAD TRACKER
  // --------------------------------------------------------------------------
  const resumeDownloadBtn = document.getElementById('download-resume-btn');
  const heroResumeBtn = document.getElementById('hero-resume-btn');

  function handleResumeDownloadClick() {
    showToast('Downloading P. Nagaraju Resume (PDF)...');
  }

  if (resumeDownloadBtn) resumeDownloadBtn.addEventListener('click', handleResumeDownloadClick);
  if (heroResumeBtn) heroResumeBtn.addEventListener('click', handleResumeDownloadClick);

  // Helper escape function for security
  function escapeHTML(str) {
    const p = document.createElement('p');
    p.appendChild(document.createTextNode(str));
    return p.innerHTML;
  }
});

// ----------------------------------------------------------------------------
// 7. GLOBAL MODAL VIEWER (FOR CERTIFICATES & PROJECT DETAILS)
// ----------------------------------------------------------------------------
function openCertModal(imageSrc, title) {
  const modal = document.getElementById('preview-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  if (modal && modalTitle && modalBody) {
    modalTitle.textContent = title || 'Certificate Preview';
    modalBody.innerHTML = `
      <div style="text-align: center;">
        <img src="${imageSrc}" alt="${title}" style="width: 100%; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); margin-bottom: 1.2rem; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
        <a href="${imageSrc}" target="_blank" class="btn btn-primary btn-sm" download>
          <i class="fa-solid fa-download"></i> Download / View Full Image
        </a>
      </div>
    `;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }
}

function openDetailsModal(title, description) {
  const modal = document.getElementById('preview-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  if (modal && modalTitle && modalBody) {
    modalTitle.textContent = title;
    modalBody.innerHTML = `
      <div style="line-height: 1.7; color: var(--text-secondary);">
        <p style="margin-bottom: 1rem; font-size: 1rem;">${description}</p>
        <div style="padding: 1rem; background: rgba(255, 255, 255, 0.04); border-radius: 8px; border-left: 3px solid var(--accent-purple);">
          <strong style="color: #fff;"><i class="fa-solid fa-info-circle"></i> Quick Note:</strong>
          <p style="font-size: 0.88rem; margin-top: 0.4rem;">
            You can link this directly to your GitHub repository or hosted demo once ready.
          </p>
        </div>
      </div>
    `;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }
}

function closeModal() {
  const modal = document.getElementById('preview-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }
}

// Attach modal close handlers
document.addEventListener('DOMContentLoaded', () => {
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.getElementById('modal-overlay');

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});

// ----------------------------------------------------------------------------
// 8. TOAST NOTIFICATION UTILITY
// ----------------------------------------------------------------------------
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.innerHTML = `<i class="fa-solid fa-bell text-accent"></i> <span>${message}</span>`;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
