export const TOKEN_EXPIRY_MINUTES = 60;
export const REFRESH_TOKEN_EXPIRY_DAYS = 7;

const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

const base64UrlEncode = (value: string): string => {
  const bytes: number[] = [];
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push((code >> 6) | 0xc0, (code & 0x3f) | 0x80);
    } else {
      bytes.push((code >> 12) | 0xe0, ((code >> 6) & 0x3f) | 0x80, (code & 0x3f) | 0x80);
    }
  }
  let result = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = bytes[i + 1];
    const b2 = bytes[i + 2];
    result +=
      BASE64_CHARS[b0 >> 2] +
      BASE64_CHARS[((b0 & 3) << 4) | ((b1 ?? 0) >> 4)] +
      (b1 !== undefined ? BASE64_CHARS[((b1 & 15) << 2) | ((b2 ?? 0) >> 6)] : '=') +
      (b2 !== undefined ? BASE64_CHARS[b2 & 63] : '=');
  }
  return result.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
};

export const generateJWT = (email: string): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: email,
      email,
      iat: now,
      exp: now + TOKEN_EXPIRY_MINUTES * 60,
    }),
  );
  const signature = base64UrlEncode(`${header}.${payload}`);
  return `${header}.${payload}.${signature}`;
};

export const generateRefreshToken = (email: string): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: email,
      email,
      iat: now,
      exp: now + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60,
      type: 'refresh',
    }),
  );
  const signature = base64UrlEncode(`${header}.${payload}`);
  return `${header}.${payload}.${signature}`;
};

const base64UrlDecode = (value: string): string => {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const lookup = Array.from({ length: 128 }, (_, i) =>
    BASE64_CHARS.indexOf(String.fromCharCode(i)),
  );
  const bytes: number[] = [];
  for (let i = 0; i < padded.length; i += 4) {
    const a = lookup[padded.charCodeAt(i)];
    const b = lookup[padded.charCodeAt(i + 1)];
    const c = lookup[padded.charCodeAt(i + 2)];
    const d = lookup[padded.charCodeAt(i + 3)];
    bytes.push((a << 2) | (b >> 4));
    if (c !== -1) {
      bytes.push(((b & 15) << 4) | (c >> 2));
    }
    if (d !== -1) {
      bytes.push(((c & 3) << 6) | d);
    }
  }
  return bytes.map((b) => String.fromCharCode(b)).join('');
};

export const decodeJWT = (token: string): Record<string, unknown> | null => {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(base64UrlDecode(payload));
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeJWT(token);
  if (!decoded?.exp || typeof decoded.exp !== 'number') {
    return true;
  }
  return Date.now() >= decoded.exp * 1000;
};
