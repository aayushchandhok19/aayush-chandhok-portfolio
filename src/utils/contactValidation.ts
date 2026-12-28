export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot spam-trap field; must remain empty for legitimate users. */
  companyWebsite?: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  form?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  isSpam: boolean;
  errors: ContactValidationErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult {
  if (values.companyWebsite && values.companyWebsite.trim().length > 0) {
    return {
      isValid: false,
      isSpam: true,
      errors: { form: 'Submission could not be processed.' },
    };
  }

  const errors: ContactValidationErrors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.fullName = 'Please enter your full name.';
  } else if (name.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues,
): string {
  const subject = values.subject.trim() || 'Portfolio Inquiry';
  const bodyLines = [
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    '',
    values.message.trim(),
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  // URLSearchParams encodes spaces as '+', which some mail clients display literally.
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
