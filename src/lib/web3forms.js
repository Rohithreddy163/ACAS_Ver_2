import { WEB3FORMS_ACCESS_KEY } from '../config.js';

export const isFormConfigured = () =>
  Boolean(WEB3FORMS_ACCESS_KEY) && !WEB3FORMS_ACCESS_KEY.startsWith('YOUR_');

/**
 * POSTs a plain object to Web3Forms. Resolves on success, throws an Error with a
 * user-facing message otherwise.
 */
export async function submitToWeb3Forms(fields) {
  if (!isFormConfigured()) {
    throw new Error(
      'This form isn’t connected yet. Please call or email us and we’ll get straight back to you.',
    );
  }
  let res;
  try {
    res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...fields }),
    });
  } catch {
    throw new Error('Network error — please check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Something went wrong. Please try again or call us.');
  }
  return data;
}
