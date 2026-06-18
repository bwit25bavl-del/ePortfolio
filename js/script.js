/* Global interactive behavior shared across the portfolio. */

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || 'home';
  const yearElement = document.querySelector('[data-year]');

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  highlightActiveNav();

  if (page === 'html') {
    setupHtmlPage();
  }

  if (page === 'css') {
    setupCssPage();
  }

  if (page === 'javascript') {
    setupJavaScriptPage();
  }
});

function highlightActiveNav() {
  const currentPath = window.location.pathname.replace(/\\/g, '/');
  const navLinks = document.querySelectorAll('.navbar .nav-link');

  navLinks.forEach((link) => {
    const target = link.getAttribute('href');
    if (!target) {
      return;
    }

    const isRootIndex = currentPath.endsWith('/index.html') || currentPath.endsWith('/');
    const normalizedTarget = target.replace('./', '');

    if (
      (isRootIndex && normalizedTarget === '../index.html') ||
      currentPath.endsWith(normalizedTarget) ||
      currentPath.endsWith('/' + normalizedTarget)
    ) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

function setupHtmlPage() {
  const form = document.getElementById('html-demo-form');
  const feedback = document.getElementById('html-form-feedback');
  const output = document.getElementById('html-form-output');

  if (!form || !feedback || !output) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const topic = form.topic.value.trim();

    if (!fullName || !email || !topic) {
      feedback.className = 'alert alert-danger mt-3';
      feedback.textContent = 'Please complete all required fields before submitting the example form.';
      output.textContent = 'The form is waiting for valid input.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      feedback.className = 'alert alert-warning mt-3';
      feedback.textContent = 'The email address needs a valid format, such as name@example.com.';
      output.textContent = 'The form is waiting for valid input.';
      return;
    }

    feedback.className = 'alert alert-success mt-3';
    feedback.textContent = `Thank you, ${fullName}. Your semantic HTML form example has been submitted successfully.`;
    output.textContent = `${fullName} requested the topic “${topic}” using a fully labelled and accessible form.`;
    form.reset();
  });
}

function setupCssPage() {
  const preview = document.querySelector('[data-css-preview]');
  const status = document.getElementById('css-preview-status');
  const spacingSlider = document.getElementById('css-spacing-slider');
  const spacingValue = document.getElementById('css-spacing-value');
  const styleButtons = document.querySelectorAll('[data-style-option]');

  if (!preview) {
    return;
  }

  const refreshStatus = () => {
    if (status) {
      const active = preview.classList.contains('rounded')
        ? 'rounded corners'
        : preview.classList.contains('spacious')
          ? 'extra spacing'
          : preview.classList.contains('shadowed')
            ? 'deeper shadow'
            : 'base styling';
      status.textContent = `Current preview style: ${active}.`;
    }
  };

  styleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const option = button.dataset.styleOption;

      preview.classList.remove('rounded', 'spacious', 'shadowed');
      if (option) {
        preview.classList.add(option);
      }

      styleButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      refreshStatus();
    });
  });

  if (spacingSlider && spacingValue) {
    const updateSpacing = () => {
      const px = Number(spacingSlider.value);
      spacingValue.textContent = `${px}px`;
      preview.querySelector('.preview-box').style.padding = `${px}px`;
    };

    spacingSlider.addEventListener('input', updateSpacing);
    updateSpacing();
  }

  refreshStatus();
}

function setupJavaScriptPage() {
  const counterValue = document.getElementById('counter-value');
  const counterButtons = document.querySelectorAll('[data-counter-action]');
  const quoteButton = document.getElementById('quote-button');
  const quoteOutput = document.getElementById('quote-output');
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');
  const validationForm = document.getElementById('js-validation-form');
  const validationFeedback = document.getElementById('js-validation-feedback');
  const summaryOutput = document.getElementById('js-summary-output');
  const statusButton = document.getElementById('status-button');
  const statusOutput = document.getElementById('status-output');

  const state = {
    counter: 0,
    selectedTech: 'Full Stack',
  };

  const quotes = [
    'JavaScript turns a static document into an interactive experience.',
    'Events are how the browser and the user communicate with your page.',
    'DOM manipulation allows content to update without a page reload.'
  ];

  const renderCounter = () => {
    if (counterValue) {
      counterValue.textContent = String(state.counter);
    }
  };

  renderCounter();

  counterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.counterAction;

      if (action === 'increase') {
        state.counter += 1;
      }

      if (action === 'decrease') {
        state.counter -= 1;
      }

      if (action === 'reset') {
        state.counter = 0;
      }

      renderCounter();
    });
  });

  if (quoteButton && quoteOutput) {
    quoteButton.addEventListener('click', () => {
      const quote = quotes[Math.floor(Math.random() * quotes.length)];
      quoteOutput.textContent = quote;
    });
  }

  if (taskForm && taskInput && taskList) {
    taskForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const taskText = taskInput.value.trim();

      if (!taskText) {
        return;
      }

      const item = document.createElement('li');
      item.className = 'list-group-item d-flex justify-content-between align-items-center bg-transparent text-light border-secondary-subtle';
      item.innerHTML = `<span>${taskText}</span><button type="button" class="btn btn-sm btn-outline-light">Done</button>`;

      item.querySelector('button').addEventListener('click', () => {
        item.remove();
      });

      taskList.prepend(item);
      taskInput.value = '';
      taskInput.focus();
    });
  }

  if (validationForm && validationFeedback && summaryOutput) {
    validationForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = validationForm.name.value.trim();
      const email = validationForm.email.value.trim();
      const message = validationForm.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        validationFeedback.className = 'alert alert-danger mt-3';
        validationFeedback.textContent = 'All fields are required for the JavaScript validation example.';
        summaryOutput.textContent = 'Validation result appears here after submission.';
        return;
      }

      if (!emailPattern.test(email)) {
        validationFeedback.className = 'alert alert-warning mt-3';
        validationFeedback.textContent = 'Please provide a valid email format.';
        summaryOutput.textContent = 'Validation result appears here after submission.';
        return;
      }

      validationFeedback.className = 'alert alert-success mt-3';
      validationFeedback.textContent = `Validation successful. ${name} is ready to submit a portfolio enquiry.`;
      summaryOutput.textContent = `${name} submitted a message containing ${message.length} characters.`;
      validationForm.reset();
    });
  }

  if (statusButton && statusOutput) {
    statusButton.addEventListener('click', () => {
      state.selectedTech = state.selectedTech === 'Full Stack' ? 'JavaScript' : 'Full Stack';
      statusOutput.textContent = `The page is highlighting ${state.selectedTech} thinking right now.`;
      statusButton.textContent = `Focus on ${state.selectedTech === 'Full Stack' ? 'JavaScript' : 'Full Stack'} concepts`;
    });
  }
}
