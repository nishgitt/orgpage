const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  siteNav.classList.toggle('is-open', !isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    siteNav.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const storySlides = Array.from(document.querySelectorAll('[data-story-slide]'));
const storyDots = Array.from(document.querySelectorAll('[data-story-to]'));
let activeStory = 0;

function showStory(nextIndex) {
  activeStory = (nextIndex + storySlides.length) % storySlides.length;

  storySlides.forEach((slide, index) => {
    const isActive = index === activeStory;
    slide.hidden = !isActive;
    slide.setAttribute('aria-hidden', String(!isActive));
  });

  storyDots.forEach((dot, index) => {
    if (index === activeStory) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });

  const number = String(activeStory + 1).padStart(2, '0');
  document.querySelector('#story-count').innerHTML = `${number} <i>/</i> 03`;
  document.querySelector('#story-live').textContent = `Story ${activeStory + 1} of ${storySlides.length}`;
}

document.querySelector('[data-story-prev]').addEventListener('click', () => showStory(activeStory - 1));
document.querySelector('[data-story-next]').addEventListener('click', () => showStory(activeStory + 1));
storyDots.forEach((dot) => dot.addEventListener('click', () => showStory(Number(dot.dataset.storyTo))));

const goodTurnTasks = Array.from(document.querySelectorAll('[data-goodturn-task]'));
goodTurnTasks.forEach((task) => {
  task.addEventListener('change', () => {
    const selectedCount = goodTurnTasks.filter((item) => item.checked).length;
    task.closest('.challenge-item').classList.toggle('is-done', task.checked);
    document.querySelector('#task-progress-label').textContent = `${selectedCount} of ${goodTurnTasks.length} good turns picked`;
    document.querySelector('#task-progress').style.width = `${(selectedCount / goodTurnTasks.length) * 100}%`;
    document.querySelector('.progress-track').setAttribute('aria-valuenow', String(selectedCount));
  });
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Hello from ${name}`);
  const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
  document.querySelector('#form-message').textContent = 'Opening your email app so you can send this note.';
  window.location.href = `mailto:hello@goodturn.org?subject=${subject}&body=${body}`;
});
