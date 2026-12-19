export type CaptchaChallenge = { a: number; b: number };
export type CaptchaAnswer = CaptchaChallenge & { answer: number };

function isDigit(n: number): boolean {
  return Number.isInteger(n) && n >= 1 && n <= 9;
}

/** `rand` returns a number in [0, 1), like Math.random. */
export function makeCaptcha(rand: () => number): CaptchaChallenge {
  return { a: 1 + Math.floor(rand() * 9), b: 1 + Math.floor(rand() * 9) };
}

export function verifyCaptcha({ a, b, answer }: CaptchaAnswer): boolean {
  return isDigit(a) && isDigit(b) && answer === a + b;
}

/** A phone number has 10 to 15 digits; spaces, brackets, dashes and a leading + are allowed. */
export function isValidPhone(value: string): boolean {
  if (!/^[+\d][\d\s()-]*$/.test(value.trim())) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}
