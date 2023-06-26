export type Listener<T> = (payload: T) => void;

export class EventBus<Events extends Record<string, unknown>> {
  private handlers: { [K in keyof Events]?: Listener<Events[K]>[] } = {};

  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): () => void {
    if (!this.handlers[event]) {
      this.handlers[event] = [];
    }
    this.handlers[event].push(listener);

    return () => this.off(event, listener);
  }

  off<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    const stack = this.handlers[event];
    if (!stack) return;
    this.handlers[event] = stack.filter(fn => fn !== listener) as Listener<Events[K]>[];
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    const stack = this.handlers[event];
    if (!stack) return;
    for (const fn of stack) {
      fn(payload);
    }
  }

  once<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    const wrapper = (payload: Events[K]) => {
      this.off(event, wrapper);
      listener(payload);
    };
    this.on(event, wrapper);
  }
}
