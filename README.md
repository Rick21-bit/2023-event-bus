# event-bus

a typed in memory event bus for node and typescript.

## usage

```typescript
import { EventBus } from './src';

const bus = new EventBus<{ ping: { msg: string } }>();

bus.on('ping', data => console.log(data.msg));
bus.emit('ping', { msg: 'hello' });
```

## run tests

```bash
npm run build
npm test
```
