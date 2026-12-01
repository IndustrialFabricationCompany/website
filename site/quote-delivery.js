export class QuoteDeliveryError extends Error {
  constructor(message, uncertain = false) {
    super(message);
    this.name = 'QuoteDeliveryError';
    this.uncertain = uncertain;
  }
}

const limits = { name: 100, company: 160, email: 254, phone: 50, projectType: 100, message: 5000, _gotcha: 200 };

export function prepareQuote(values) {
  const fields = {};
  for (const [key, limit] of Object.entries(limits)) {
    fields[key] = String(values[key] || '').trim();
    if (fields[key].length > limit) throw new QuoteDeliveryError('Please shorten your request to fit the field limits.');
  }
  if (!fields.name || !fields.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    throw new QuoteDeliveryError('Please enter your name, a valid email address, and project details.');
  }
  if (fields._gotcha) throw new QuoteDeliveryError('We couldn’t send this request. Please contact us by phone or email.');
  return fields;
}

export async function sendQuote(endpoint, values, { fetchImpl = globalThis.fetch, timeoutMs = 20000 } = {}) {
  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]{6,64}$/.test(endpoint)) {
    throw new QuoteDeliveryError('Online quote requests are not available yet. Please contact us by phone or email.');
  }
  const fields = prepareQuote(values);
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  body.set('_subject', 'Website Quote Request — Industrial Fabrication Company');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST', headers: { Accept: 'application/json' }, body,
      signal: controller.signal, credentials: 'omit', redirect: 'error',
    });
    if (response.status === 429) throw new QuoteDeliveryError('The form is temporarily busy. Please try again later, or call or email us.');
    if (!response.ok) {
      if (response.status >= 500) throw new QuoteDeliveryError('We couldn’t confirm your request was received. Please call or email us before sending it again.', true);
      throw new QuoteDeliveryError('We couldn’t send your request. Please check your details, or contact us by phone or email.');
    }
    const result = await response.json().catch(() => null);
    if (result?.ok !== true) throw new QuoteDeliveryError('We couldn’t confirm your request was received. Please call or email us before sending it again.', true);
    return { accepted: true };
  } catch (error) {
    if (error instanceof QuoteDeliveryError) throw error;
    throw new QuoteDeliveryError('We couldn’t confirm your request was received. Please call or email us before sending it again.', true);
  } finally {
    clearTimeout(timer);
  }
}
