import { prepareQuote, sendQuote } from './quote-delivery.js';

const form = document.querySelector('#quote-form');
if (form) {
  const dialog = document.querySelector('#request-dialog');
  const summary = document.querySelector('#request-summary');
  const sendButton = document.querySelector('#send-request');
  const reviewButton = form.querySelector('[type="submit"]');
  const deliveryStatus = document.querySelector('#quote-status');
  const requestStatus = document.querySelector('#request-status');
  const endpoint = form.dataset.endpoint || '';
  let reviewedFields;
  let sending = false;

  function showStatus(element, message, state = 'error') {
    element.textContent = message;
    element.dataset.state = state;
    element.hidden = false;
  }

  form.querySelectorAll('[required]').forEach(input => {
    input.addEventListener('input', () => input.setCustomValidity(''));
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (sending) return;
    for (const input of form.querySelectorAll('[required]')) {
      input.setCustomValidity(input.value.trim() ? '' : 'Please complete this field.');
    }
    if (!form.reportValidity()) return;
    try {
      reviewedFields = prepareQuote(Object.fromEntries(new FormData(form)));
    } catch (error) {
      showStatus(deliveryStatus, error.message);
      deliveryStatus.focus();
      return;
    }
    summary.replaceChildren();
    for (const [label, key] of [['Name', 'name'], ['Company', 'company'], ['Email', 'email'], ['Phone', 'phone'], ['Project type', 'projectType'], ['Project details', 'message']]) {
      if (!reviewedFields[key]) continue;
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      term.textContent = label;
      definition.textContent = reviewedFields[key];
      summary.append(term, definition);
    }
    requestStatus.hidden = true;
    sendButton.disabled = !endpoint;
    sendButton.textContent = 'Send Quote Request';
    dialog.showModal();
    document.body.classList.add('modal-open');
  });

  sendButton.addEventListener('click', async () => {
    if (sending || !reviewedFields || !endpoint) return;
    sending = true;
    sendButton.disabled = true;
    reviewButton.disabled = true;
    sendButton.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    showStatus(requestStatus, 'Sending your request…', 'pending');
    try {
      await sendQuote(endpoint, reviewedFields);
      form.reset();
      reviewedFields = undefined;
      dialog.close();
      showStatus(deliveryStatus, 'Your quote request has been submitted. Our team will follow up using the contact details you provided.', 'success');
      deliveryStatus.focus();
    } catch (error) {
      showStatus(requestStatus, error.message);
      showStatus(deliveryStatus, error.message);
      sendButton.disabled = Boolean(error.uncertain);
      sendButton.textContent = error.uncertain ? 'Receipt Unconfirmed' : 'Try Sending Again';
      if (!dialog.open) deliveryStatus.focus();
    } finally {
      sending = false;
      reviewButton.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });

  // Disabled in HTML so a script-load failure cannot accidentally submit to the local page.
  reviewButton.disabled = false;
}
