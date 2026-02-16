const CLIENT_LIST_URL = import.meta.env.VITE_CLIENT_LIST_URL || 'https://assets.tandem78.com/ada/clients-list.txt';

const DEV_HOSTNAMES = ['localhost', '127.0.0.1'];

const matchesWildcard = (hostname: string, pattern: string): boolean => {
  if (pattern.startsWith('*.')) {
    const suffix = pattern.slice(1); // e.g. ".your-domain.com"
    return hostname.endsWith(suffix) || hostname === pattern.slice(2);
  }
  return hostname === pattern;
};

export const validateDomain = async (): Promise<boolean> => {
  try {
    const currentHostname = window.location.hostname;

    // Always allow dev environments
    if (DEV_HOSTNAMES.includes(currentHostname)) {
      return true;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(CLIENT_LIST_URL, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Failed to fetch client list: ${response.status}`);
    }

    const clientList = await response.text();
    const domains = clientList
      .split('\n')
      .map(d => d.trim().toLowerCase())
      .filter(d => d.length > 0 && !d.startsWith('#'));

    return domains.some(pattern => matchesWildcard(currentHostname.toLowerCase(), pattern));
  } catch (error) {
    console.error('Error validating domain:', error);
    // Fail closed: deny access if validation fails
    return false;
  }
};
