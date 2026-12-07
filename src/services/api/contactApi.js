import { apiPost } from './client';

/** Submit a contact message for email delivery by the backend. */
export function submitContactMessage(message) {
  return apiPost('/contact', message);
}

export default { submitContactMessage };
