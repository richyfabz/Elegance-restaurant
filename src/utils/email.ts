type MailDraft = {
  to: string;
  subject: string;
  body: string;
};

export function createMailtoUrl({ to, subject, body }: MailDraft) {
  const params = new URLSearchParams({
    subject,
    body,
  });

  return `mailto:${to}?${params.toString()}`;
}

export function openMailDraft(draft: MailDraft) {
  const mailtoUrl = createMailtoUrl(draft);
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return mailtoUrl;
  }

  if (typeof window.open !== 'function' || window.open.toString().includes('notImplemented')) {
    return mailtoUrl;
  }

  window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
  return mailtoUrl;
}
