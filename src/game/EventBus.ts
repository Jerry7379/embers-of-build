import mitt from 'mitt';
import type { Emitter, Handler } from 'mitt';
import type { GameEventMap } from './events';

type AnyGameEvent = keyof GameEventMap;

type MittEvents = {
  [K in AnyGameEvent]: GameEventMap[K];
};

const emitter: Emitter<MittEvents> = mitt<MittEvents>();

export const EventBus = {
  emit<K extends AnyGameEvent>(type: K, event: GameEventMap[K]): void {
    emitter.emit(type, event);
  },

  on<K extends AnyGameEvent>(type: K, handler: Handler<GameEventMap[K]>): void {
    emitter.on(type, handler);
  },

  off<K extends AnyGameEvent>(type: K, handler: Handler<GameEventMap[K]>): void {
    emitter.off(type, handler);
  },
};
