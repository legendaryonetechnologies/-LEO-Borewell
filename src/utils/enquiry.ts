import type { EnquiryFormState, EnquiryValidationErrors } from '../types/site';

export const INITIAL_ENQUIRY_STATE: EnquiryFormState = {
  name: '',
  contactMethod: 'phone-placeholder',
  contactValue: '',
  broadLocality: '',
  requestedService: 'Borewell project enquiry',
  siteType: 'Residential plot',
  appointmentPreference: 'Morning (08:00 – 12:00 placeholder)',
  preferredDay: '',
  notes: '',
};

export function validateEnquiryForm(
  form: EnquiryFormState
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter a name or alias (at least 2 characters).';
  }

  if (form.contactMethod !== 'callback-note') {
    const trimmed = form.contactValue.trim();
    if (!trimmed) {
      errors.contactValue =
        form.contactMethod === 'email-placeholder'
          ? 'Please enter a placeholder email address.'
          : 'Please enter a placeholder phone number or note.';
    } else if (
      form.contactMethod === 'email-placeholder' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
    ) {
      errors.contactValue = 'Please enter a valid email format (e.g. name@example.com).';
    } else if (
      form.contactMethod === 'phone-placeholder' &&
      trimmed.replace(/\D/g, '').length < 7
    ) {
      errors.contactValue = 'Please enter at least 7 digits for a demo phone placeholder.';
    }
  }

  if (!form.broadLocality.trim() || form.broadLocality.trim().length < 3) {
    errors.broadLocality =
      'Enter a broad locality or town name (no exact street address required).';
  }

  if (!form.requestedService.trim()) {
    errors.requestedService = 'Select a requested service category.';
  }

  if (!form.siteType.trim()) {
    errors.siteType = 'Select your site type.';
  }

  if (!form.appointmentPreference.trim()) {
    errors.appointmentPreference = 'Select an appointment preference.';
  }

  return errors;
}

export function formatEnquirySummary(form: EnquiryFormState): string {
  const contactLine =
    form.contactMethod === 'callback-note'
      ? 'Callback requested (no contact value entered)'
      : `${
          form.contactMethod === 'email-placeholder'
            ? 'Email placeholder'
            : 'Phone placeholder'
        }: ${form.contactValue.trim()}`;

  const lines = [
    'LEO Borewell — Local Demo Enquiry Summary',
    'Status: Demo only — no enquiry has been sent.',
    '----------------------------------------',
    `Name / Alias: ${form.name.trim()}`,
    `Preferred Contact: ${contactLine}`,
    `Broad Locality: ${form.broadLocality.trim()}`,
    `Requested Service: ${form.requestedService}`,
    `Site Type: ${form.siteType}`,
    `Appointment Preference: ${form.appointmentPreference}`,
  ];

  if (form.preferredDay.trim()) {
    lines.push(`Preferred Date (illustrative): ${form.preferredDay.trim()}`);
  }

  if (form.notes.trim()) {
    lines.push(`Additional Note: ${form.notes.trim()}`);
  }

  lines.push('----------------------------------------');
  lines.push('Note: Fictional business website demo by Legendary One.');

  return lines.join('\n');
}
