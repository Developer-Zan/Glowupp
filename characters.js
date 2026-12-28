// Live Upp characters. Every .figure starts as a still image and becomes a live Rive
// character when it nears the screen. If Rive cannot load, the still image stays.
(() => {
  const BASE = {
    skin: 'Default', gender: 'Male', hairStyle: 'Short', headwear: 'None', eyewear: 'None', handItem: 'None',
    facialHair: 'None', expression: 'Happy', pointAt: 'None', medal: false, muscular: 0, fat: 0
  };
  const LOOKS = {
    start: {},
    lifter: { skin: 'GymRat', headwear: 'Headband', handItem: 'Dumbbell', expression: 'Determined', muscular: 25 },
    runner: { skin: 'Runner', eyewear: 'SportShades', handItem: 'WaterBottle', muscular: 45 },
    eater: { handItem: 'Banana', expression: 'Excited', muscular: 60 },
    champion: { skin: 'Champion', headwear: 'Crown', medal: true, facialHair: 'Beard', expression: 'Excited', muscular: 85 },
    'everyday-f': { gender: 'Female', hairStyle: 'Ponytail', headwear: 'Cap_Common', muscular: 20 },
    pointing: { gender: 'Female', skin: 'Yoga', hairStyle: 'Bun', pointAt: 'Left' }
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const characters = new Map();
  let runtimePromise;
  let assets;

  const runtime = () => runtimePromise ||= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'vendor/rive.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  }).then(() => {
    rive.RuntimeLoader.setWasmUrl('vendor/rive.wasm');
    rive.RuntimeLoader.setWasmFallbackUrl(null);
  });
  const file = async url => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} is unavailable`);
    return response.arrayBuffer();
  };
  window.uppRive = { runtime, file };

  const loadAssets = () => assets ||= Promise.all([runtime(), file('karakter1.riv')]).then(([, buffer]) => buffer);

  class Character {
    constructor(element) {
      this.element = element;
      this.values = { ...BASE, ...LOOKS[element.dataset.look] };
      characters.set(element, this);
    }

    async start() {
      if (this.starting) return;
      this.starting = true;
      const buffer = await loadAssets();
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      const box = this.element.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * scale);
      canvas.height = Math.round(box.height * scale);
      this.dropBackground(canvas);
      this.element.append(canvas);
      this.canvas = canvas;
      this.rive = new rive.Rive({
        buffer, canvas, artboard: 'Avatar', stateMachine: 'Avatar', autoplay: true, autoBind: true,
        layout: new rive.Layout({ fit: rive.Fit.Contain }),
        onLoad: () => {
          this.model = this.rive.viewModelInstance;
          for (const name in this.values) this.apply(name, this.values[name]);
          if (this.onReady) this.onReady();
        },
        onLoadError: () => canvas.remove()
      });
    }

    // The artboard paints a solid slate rectangle first. Skipping that one fill per
    // frame lets the character stand on the page's own colours.
    dropBackground(canvas) {
      const context = canvas.getContext('2d');
      const fill = context.fill.bind(context);
      const clearRect = context.clearRect.bind(context);
      let first = true;
      context.clearRect = (...args) => { first = true; clearRect(...args); };
      context.fill = (...args) => {
        if (!first) return fill(...args);
        first = false;
        // Colours arrive a frame or two after loading; until then everything is black.
        if (context.fillStyle !== '#000000') this.element.classList.add('live');
      };
    }

    apply(name, value) {
      if (!this.model) return;
      const kind = typeof value === 'number' ? 'number' : typeof value === 'boolean' ? 'boolean' : 'enum';
      const property = this.model[kind](name);
      if (property && property.value !== value) property.value = value;
    }

    set(changes) {
      Object.assign(this.values, changes);
      for (const name in changes) this.apply(name, changes[name]);
    }

    look(name, keep = {}) {
      this.element.querySelector('img').src = `character-${name}.webp`;
      this.set({ ...BASE, ...LOOKS[name], ...keep });
    }

    move(name) {
      if (!this.model) return;
      this.model.enum('emote').value = name;
      this.model.trigger('playEmote').trigger();
    }

    visible(isVisible) {
      if (!this.rive) return;
      if (isVisible) this.rive.startRendering(); else this.rive.stopRendering();
    }
  }

  document.querySelectorAll('.figure').forEach(element => new Character(element));

  // With reduced motion the still images stay; only the locker, which people
  // operate themselves, goes live.
  const mayAnimate = element => !reduced.matches || 'locker' in element.dataset;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    const character = characters.get(entry.target);
    if (entry.isIntersecting && mayAnimate(entry.target)) character.start().catch(() => {});
    character.visible(entry.isIntersecting);
  }), { rootMargin: '25% 0px' });
  const watch = () => characters.forEach((_, element) => observer.observe(element));
  if (document.readyState === 'complete') watch(); else addEventListener('load', watch, { once: true });

  window.uppCharacter = element => characters.get(element);
})();
