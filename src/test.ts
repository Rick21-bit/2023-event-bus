import { EventBus } from './index';

interface AppEvents {
  loaded: { at: number };
  click: { target: string };
}

const bus = new EventBus<AppEvents>();
let loadedCalled = false;
let clickValue = '';

bus.on('loaded', data => {
  loadedCalled = true;
  console.log('loaded at', data.at);
});

const unsub = bus.on('click', data => {
  clickValue = data.target;
});

bus.emit('loaded', { at: Date.now() });
bus.emit('click', { target: 'button' });
unsub();
bus.emit('click', { target: 'background' });

console.assert(loadedCalled, 'loaded event should fire');
console.assert(clickValue === 'button', 'click value should match first emit');

// once test
let onceCount = 0;
bus.once('loaded', () => {
  onceCount++;
});
bus.emit('loaded', { at: 1 });
bus.emit('loaded', { at: 2 });
console.assert(onceCount === 1, 'once listener should only fire once');

console.log('event-bus tests passed');
