import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { validateDomain } from './domainValidator';

describe('validateDomain', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true,
    });
  });

  const setHostname = (hostname: string) => {
    Object.defineProperty(window, 'location', {
      value: { ...originalLocation, hostname },
      writable: true,
    });
  };

  it('allows localhost without fetching', async () => {
    setHostname('localhost');
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const result = await validateDomain();

    expect(result).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('allows 127.0.0.1 without fetching', async () => {
    setHostname('127.0.0.1');
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const result = await validateDomain();

    expect(result).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('allows a domain that is in the client list', async () => {
    setHostname('tandem78.com');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('tandem78.com\nexample.com\n', { status: 200 })
    );

    const result = await validateDomain();

    expect(result).toBe(true);
  });

  it('rejects a domain not in the client list', async () => {
    setHostname('evil-site.com');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('tandem78.com\nexample.com\n', { status: 200 })
    );

    const result = await validateDomain();

    expect(result).toBe(false);
  });

  it('supports wildcard domains', async () => {
    setHostname('app.your-domain.com');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('*.your-domain.com\n', { status: 200 })
    );

    const result = await validateDomain();

    expect(result).toBe(true);
  });

  it('matches the bare domain for a wildcard entry', async () => {
    setHostname('your-domain.com');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('*.your-domain.com\n', { status: 200 })
    );

    const result = await validateDomain();

    expect(result).toBe(true);
  });

  it('ignores comment lines and empty lines', async () => {
    setHostname('tandem78.com');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('# This is a comment\n\ntandem78.com\n', { status: 200 })
    );

    const result = await validateDomain();

    expect(result).toBe(true);
  });

  it('is case-insensitive', async () => {
    setHostname('Tandem78.COM');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('tandem78.com\n', { status: 200 })
    );

    const result = await validateDomain();

    expect(result).toBe(true);
  });

  it('returns false when fetch fails', async () => {
    setHostname('tandem78.com');
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

    const result = await validateDomain();

    expect(result).toBe(false);
  });

  it('returns false when response is not ok', async () => {
    setHostname('tandem78.com');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('', { status: 500 })
    );

    const result = await validateDomain();

    expect(result).toBe(false);
  });
});
