import { useAppStore } from '../lib/store';

describe('Sample Test', () => {
  it('should pass a trivial test', () => {
    expect(1 + 1).toBe(2);
  });

  it('should test store initialization', () => {
    const store = useAppStore.getState();
    expect(store.user).toBeNull();
  });
});
