// The app's mystery chest, full screen. The Rive file runs the game itself: each of
// three taps may upgrade the chest, then one more trigger opens it.
(() => {
  const RARITIES = ['Common', 'Rare', 'Legendary', 'Legendary'];
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const dialog = document.querySelector('#chestDialog');
  const stage = dialog.querySelector('.chest-stage');
  const tap = dialog.querySelector('.chest-tap');
  const hint = dialog.querySelector('.chest-hint');
  const reward = dialog.querySelector('.chest-reward');
  let file;
  let current;

  const load = () => {
    file ||= Promise.all([uppRive.runtime(), uppRive.file('chest.riv')]).then(([, buffer]) => buffer);
    file.catch(() => { file = null; });
    return file;
  };

  // The canvas renderer has no blur, so the soft background lights would come out as
  // hard circles. They are always the 3rd to 8th shapes painted in a frame.
  const dropLights = canvas => {
    const context = canvas.getContext('2d');
    const fill = context.fill.bind(context);
    const clearRect = context.clearRect.bind(context);
    let count = 0;
    let drawn = 0;
    context.clearRect = (...args) => { count = 0; clearRect(...args); };
    context.fill = (...args) => {
      count += 1;
      // The file paints only a black screen for its first two seconds. The still image
      // in the stage covers that, plus the 20 frames the chest needs to get its colours.
      if (count === 40 && ++drawn === 20) canvas.classList.add('live');
      if (count < 3 || count > 8) fill(...args);
    };
  };

  const close = () => {
    if (!current) return;
    current.closed = true;
    current.rive?.cleanup();
    current.canvas.remove();
    current = null;
  };
  dialog.addEventListener('close', close);
  dialog.querySelector('.chest-close').addEventListener('click', () => dialog.close());

  const play = async (buffer, pickReward, onWear) => {
    const canvas = document.createElement('canvas');
    const chest = current = { canvas, taps: 0, closed: false };
    reward.hidden = true;
    tap.hidden = false;
    hint.textContent = 'Tap the chest 3 times to open it';
    dialog.showModal();
    tap.focus({ preventScroll: true });
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(stage.clientWidth * scale);
    canvas.height = Math.round(stage.clientHeight * scale);
    dropLights(canvas);
    stage.append(canvas);
    await new Promise((resolve, reject) => {
      chest.rive = new rive.Rive({
        buffer, canvas, stateMachine: 'State Machine 1', autoplay: true, autoBind: true,
        layout: new rive.Layout({ fit: rive.Fit.Cover }), onLoad: resolve, onLoadError: reject
      });
    });
    const model = chest.rive.viewModelInstance;
    const left = () => model.number('num_chancesLeft').value;
    const hit = () => model.trigger('trig_click').trigger();
    tap.onclick = () => { chest.taps = Math.min(3, chest.taps + 1); };

    // A tap during an animation is ignored by the file, so keep it until it counts.
    while (!chest.closed && left() > 0) {
      if (canvas.classList.contains('live') && 3 - left() < chest.taps) hit();
      await wait(100);
      const more = left();
      const text = more === 3 ? 'Tap the chest 3 times to open it' : more ? `Tap ${more} more ${more === 1 ? 'time' : 'times'}` : 'Here it comes…';
      if (hint.textContent !== text) hint.textContent = text;
    }
    await wait(1500);
    while (!chest.closed && !model.boolean('bool_gachaOpened').value) {
      hit();
      await wait(100);
    }
    // Let the white flash clear before the text appears.
    await wait(2300);
    if (chest.closed) return;

    const rarity = Math.min(2, model.number('num_rarity').value);
    const item = pickReward(rarity);
    hint.textContent = '';
    tap.hidden = true;
    reward.querySelector('h2').textContent = `${RARITIES[rarity]} chest`;
    reward.querySelector('p').textContent = `You got ${item.text}.`;
    reward.hidden = false;
    const wear = reward.querySelector('button');
    wear.onclick = () => { dialog.close(); onWear(item); };
    wear.focus({ preventScroll: true });
  };

  window.uppChest = {
    load,
    open: async (pickReward, onWear) => {
      const buffer = await load();
      try {
        await play(buffer, pickReward, onWear);
      } catch (error) {
        if (dialog.open) dialog.close();
        throw error;
      }
    }
  };
})();
