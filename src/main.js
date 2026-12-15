import './style.css';

// 1. Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const isOpen = !mobileMenu.classList.contains('hidden');
    hamburger.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Back to Top Button
const backToTop = document.getElementById('back-to-top');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.remove('hidden');
    } else {
      backToTop.classList.add('hidden');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 3. Multi-Step Contact Form
const form = document.getElementById('multi-step-form');

if (form) {
  const steps = document.querySelectorAll('.form-step');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const submitBtn = document.getElementById('submit-btn');
  const stepLabel = document.getElementById('step-label');
  const progressBar = document.getElementById('progress-bar');
  const successMsg = document.getElementById('success-message');

  let currentStep = 0;

  function validateCurrentStep() {
    const inputs = steps[currentStep].querySelectorAll('input, select, textarea');
    for (const input of inputs) {
      if (!input.checkValidity()) {
        input.reportValidity();
        return false;
      }
    }
    return true;
  }

  function updateStep() {
    steps.forEach((step, i) => {
      step.classList.toggle('hidden', i !== currentStep);
    });

    if (stepLabel) {
      stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length}`;
    }

    if (progressBar) {
      const percent = ((currentStep + 1) / steps.length) * 100;
      progressBar.style.width = `${percent}%`;
    }

    if (prevBtn) prevBtn.classList.toggle('hidden', currentStep === 0);
    if (nextBtn) nextBtn.classList.toggle('hidden', currentStep === steps.length - 1);
    if (submitBtn) submitBtn.classList.toggle('hidden', currentStep !== steps.length - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (!validateCurrentStep()) return;
      if (currentStep < steps.length - 1) {
        currentStep++;
        updateStep();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep--;
        updateStep();
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;
    form.classList.add('hidden');
    if (successMsg) successMsg.classList.remove('hidden');
  });

  updateStep();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    displayTasks();
}