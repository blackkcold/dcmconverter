import '@testing-library/jest-dom/vitest';

import { vi } from 'vitest';

class MockMessagePort extends EventTarget {
  onmessage: ((event: MessageEvent) => void) | null = null;
  onmessageerror: ((event: MessageEvent) => void) | null = null;

  postMessage(message: unknown): void {
    const event = new MessageEvent('message', { data: message });
    this.dispatchEvent(event);
    this.onmessage?.(event);
  }

  start(): void {}

  close(): void {}
}

class MockWorker extends EventTarget {
  onmessage: ((event: MessageEvent) => void) | null = null;
  onmessageerror: ((event: MessageEvent) => void) | null = null;

  constructor(_scriptURL: string | URL, _options?: WorkerOptions) {
    super();
  }

  postMessage(message: unknown): void {
    const event = new MessageEvent('message', { data: message });
    this.dispatchEvent(event);
    this.onmessage?.(event);
  }

  terminate(): void {}
}

class MockSharedWorker extends EventTarget {
  readonly port = new MockMessagePort();
  onerror: ((event: Event) => void) | null = null;

  constructor(_scriptURL: string | URL, _options?: string | WorkerOptions) {
    super();
  }
}

vi.stubGlobal('Worker', MockWorker);
vi.stubGlobal('SharedWorker', MockSharedWorker);

Object.defineProperty(URL, 'createObjectURL', {
  configurable: true,
  value: vi.fn(() => 'blob:mock-object-url')
});

Object.defineProperty(URL, 'revokeObjectURL', {
  configurable: true,
  value: vi.fn()
});
