import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';

/**
 * Validates a contact form submission payload.
 * @param {Object} data - Form data { name, email, phone, description }
 * @returns {{ isValid: boolean, error?: string }}
 */
export const validateContactPayload = (data) => {
  if (!data.name || data.name.trim().length < 2) {
    return { isValid: false, error: 'Please provide a valid name (at least 2 characters).' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    return { isValid: false, error: 'Please provide a valid email address.' };
  }

  if (!data.description || data.description.trim().length < 5) {
    return { isValid: false, error: 'Please enter a message of at least 5 characters.' };
  }

  return { isValid: true };
};

/**
 * Submits contact form data to FormSubmit asynchronously.
 * @param {Object} payload - { name, email, phone, description }
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const sendContactMessage = async (payload) => {
  const validation = validateContactPayload(payload);
  if (!validation.isValid) {
    return { success: false, message: validation.error || 'Invalid form input.' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

  try {
    const response = await fetch(PORTFOLIO_CONFIG.endpoints.contactSubmissionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone ? payload.phone.trim() : 'Not provided',
        message: payload.description.trim(),
        _subject: `New Portfolio Message from ${payload.name.trim()}`,
        _template: 'table'
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const data = await response.json();
    return {
      success: true,
      message: data.message || 'Thank you! Your message has been sent successfully.'
    };
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      return {
        success: false,
        message: 'The request timed out. Please try again or reach out directly via email.'
      };
    }
    return {
      success: false,
      message: 'Unable to send message right now. Please email directly or try again later.'
    };
  }
};
