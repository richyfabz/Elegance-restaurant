type CredentialInput = {
  email: string;
  password: string;
};

const encoder = new TextEncoder();

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function hashPassword({ email, password }: CredentialInput) {
  const normalizedEmail = normalizeEmail(email);
  const input = `${normalizedEmail}:${password}`;
  let hash = 2166136261;
  for (const byte of encoder.encode(input)) {
    hash ^= byte;
    hash = Math.imul(hash, 16777619);
  }
  return `v1-${(hash >>> 0).toString(16).padStart(8, '0')}`;
}
