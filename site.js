const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// iOS Safari only applies :active on touch when a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true });

/* Hero: tap for a move */
const heroButton = $('[data-tap]');
const heroCharacter = uppCharacter($('.figure', heroButton));
const heroMoves = ['FlexShow', 'PowerUp', 'Backflip', 'MicDrop', 'Dab', 'Levitate', 'Floss', 'ChefsKiss', 'Robot', 'Wave'];
let heroMove = 0;
heroCharacter.onReady = () => heroCharacter.move('Wave');
heroButton.addEventListener('click', () => {
  // With reduced motion the character is still a picture until someone asks it to move.
  heroCharacter.start().catch(() => {});
  heroCharacter.move(heroMoves[heroMove++ % heroMoves.length]);
  $('.tap-hint').classList.add('done');
});

/* Countdown: disappears by itself at launch time */
const LAUNCH = new Date('2027-01-01T19:30:00+01:00');
const countdown = $('#countdown');
const clock = $$('b', countdown);
const tick = () => {
  const left = LAUNCH - Date.now();
  countdown.hidden = left <= 0;
  if (left <= 0) return;
  const seconds = Math.ceil(left / 1000);
  const parts = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  clock.forEach((element, index) => {
    // One box per digit keeps the numbers from shifting as they change.
    element.replaceChildren(...String(parts[index]).padStart(2, '0').split('').map(digit => {
      const box = document.createElement('i');
      box.textContent = digit;
      return box;
    }));
  });
  setTimeout(tick, left % 1000 || 1000);
};
const launchTime = $('time', countdown);
launchTime.dateTime = LAUNCH.toISOString();
// Shown in the visitor's own time zone.
launchTime.textContent = `${LAUNCH.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} at ${LAUNCH.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
tick();

/* Story: outfit follows the poster, muscle follows the scroll */
const story = $('.story');
const storyCharacter = uppCharacter($('[data-story]'));
const scenes = $$('.scene');
let currentScene = 'lifter';
const updateStory = () => {
  const box = story.getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
  const muscular = Math.round(10 + progress * 80);
  const reached = scenes.filter(scene => scene.getBoundingClientRect().top <= innerHeight / 2);
  const { scene } = (reached.at(-1) || scenes[0]).dataset;
  if (scene === currentScene) return storyCharacter.set({ muscular });
  currentScene = scene;
  storyCharacter.look(scene, { muscular });
};
let scrollQueued = false;
addEventListener('scroll', () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => { scrollQueued = false; updateStory(); });
}, { passive: true });
updateStory();

/* Locker */
const locker = uppCharacter($('[data-locker]'));
const lockerForm = $('#lockerForm');
lockerForm.addEventListener('submit', event => event.preventDefault());
lockerForm.addEventListener('input', ({ target }) => {
  const changes = { [target.name]: target.type === 'range' ? Number(target.value) : target.value };
  if (target.name === 'gender') changes.hairStyle = target.value === 'Female' ? 'Ponytail' : 'Short';
  locker.set(changes);
});

// XP and gems match the app: 0 common, 1 rare, 2 legendary. Every demo chest adds a dumbbell.
const loot = ['10 gems', '20 gems, 10 XP', '50 gems, 50 XP'];
const pickReward = rarity => ({ text: `${loot[rarity]} and a dumbbell` });
const takeReward = ({ text }) => {
  locker.set({ handItem: 'Dumbbell' });
  locker.move('ThumbsUp');
  $('#chestStatus').textContent = `This one had ${text}. It’s just a demo, so nothing is saved.`;
};
const chestButton = $('#openChest');
const stillChest = matchMedia('(prefers-reduced-motion: reduce)');
const openStillChest = () => takeReward(pickReward(Math.floor(Math.random() * 3)));
chestButton.addEventListener('click', async () => {
  if (stillChest.matches) return openStillChest();
  chestButton.disabled = true;
  try {
    // Without the animation the chest still gives its item.
    await uppChest.load().then(() => {
      chestButton.disabled = false;
      return uppChest.open(pickReward, takeReward);
    });
  } catch {
    openStillChest();
  } finally {
    chestButton.disabled = false;
  }
});
new IntersectionObserver((entries, observer) => {
  if (!entries.some(entry => entry.isIntersecting) || stillChest.matches) return;
  observer.disconnect();
  uppChest.load().catch(() => {});
}, { rootMargin: '50% 0px' }).observe($('.chest'));

/* Colours: each section rises over the last one as a hill, then flattens out at the top */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const hills = $$('.hill');
  let hillsQueued = false;
  const raise = () => {
    hillsQueued = false;
    const tops = hills.map(hill => hill.getBoundingClientRect().top / innerHeight);
    tops.forEach((top, index) => {
      const rise = top > 0 && top < 1 ? Math.sin(Math.PI * top) : 0;
      hills[index].style.setProperty('--rise', rise.toFixed(3));
    });
  };
  const queue = () => {
    if (hillsQueued) return;
    hillsQueued = true;
    requestAnimationFrame(raise);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  raise();
}

/* Waitlist */
const countElement = $('#waitlistCount');
const renderCount = count => {
  if (!Number.isInteger(count) || count < 1) return;
  const people = count === 1 ? 'person is' : 'people are';
  countElement.textContent = `${new Intl.NumberFormat().format(count)} ${people} already on the waitlist.`;
  countElement.hidden = false;
};
fetch('/api/waitlist-count', { headers: { Accept: 'application/json' } })
  .then(response => response.ok ? response.json() : Promise.reject())
  .then(data => renderCount(data.count))
  .catch(() => {});

const setStatus = (element, message, type = '') => {
  element.textContent = message;
  element.className = `form-status ${type}`.trim();
};

$$('[data-waitlist]').forEach(form => {
  const email = form.elements.email;
  const button = $('button', form);
  const status = $('.form-status', form);
  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    if (status.classList.contains('error')) setStatus(status, '');
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const value = email.value.trim().toLowerCase();
    if (!value || !email.validity.valid) {
      setStatus(status, 'Enter an email address like you@example.com.', 'error');
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }
    button.disabled = true;
    button.textContent = 'Joining…';
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: value, company: form.elements.company.value })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error);
      form.reset();
      renderCount(data.count);
      setStatus(status, data.duplicate ? 'You’re already on the list. We’ll be in touch.'
        : data.confirmationSent ? 'You’re on the list. Check your inbox for confirmation.'
          : 'You’re on the list. We’ll email you when your invite is ready.', 'success');
      const character = uppCharacter($('.figure', form.closest('section')));
      character.set({ pointAt: 'None' });
      character.move('Backflip');
    } catch (error) {
      const offline = error instanceof TypeError;
      setStatus(status, (!offline && error.message) || 'We couldn’t save your place. Check your connection and try again.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = 'Join the waitlist';
    }
  });
});

/* Contact */
const contactForm = $('#contactForm');
const contactStatus = $('#contactStatus');
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = $('button', contactForm);
  button.disabled = true;
  button.textContent = 'Sending…';
  setStatus(contactStatus, '');
  try {
    const response = await fetch(contactForm.action, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error();
    contactForm.reset();
    setStatus(contactStatus, 'Message sent. We’ll reply by email.', 'success');
  } catch {
    setStatus(contactStatus, 'Your message could not be sent. Try again, or write to info@glowupp.org.', 'error');
  } finally {
    button.disabled = false;
    button.textContent = 'Send message';
  }
});
