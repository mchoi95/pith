const f = () => 0; export const stub = new Proxy({}, { get: (t, k) => k === 'sing' ? () => 1.5 : f });
