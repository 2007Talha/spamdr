export const SUSPICIOUS_TLD_SET = new Set<string>([
  '.xyz', '.info', '.top', '.tk', '.zip', '.click', '.cf',
  '.ml', '.ga', '.gq', '.work', '.rest', '.bar', '.loan',
]);

export const SUSPICIOUS_URL_KEYWORDS = new Set<string>([
  'login', 'verify', 'account', 'secure', 'update', 'banking',
  'support', 'billing', 'wallet', 'recover', 'confirm', 'auth',
  'signin', 'payroll', 'gift', 'prize', 'claim', 'kyc',
]);

export const POPULAR_BRANDS = new Map<string, string>([
  ['microsoft', 'microsoft.com'],
  ['google', 'google.com'],
  ['apple', 'apple.com'],
  ['paypal', 'paypal.com'],
  ['amazon', 'amazon.com'],
  ['facebook', 'facebook.com'],
  ['netflix', 'netflix.com'],
  ['wellsfargo', 'wellsfargo.com'],
  ['chase', 'chase.com'],
  ['bankofamerica', 'bankofamerica.com'],
]);

export const URGENCY_PHRASES: ReadonlyArray<string> = [
  'account suspended', 'immediate action required', 'wire transfer',
  '24 hours to verify', 'unauthorized login', 'security alert',
  'legal action', 'final warning', 'payment failed', 'verify immediately',
];

export const FAKE_OFFER_PHRASES: ReadonlyArray<string> = [
  'congratulations', 'you won', 'claim your prize', 'free gift',
  'guaranteed return', 'double your crypto', 'risk-free investment',
  'claim reward', 'lottery winner', 'limited time bonus', 'easy money',
];

export const SOCIAL_ENGINEERING_PHRASES: ReadonlyArray<string> = [
  'keep this confidential', 'do not tell anyone', 'urgent favor',
  'gift card code', 'remote desktop', 'anydesk', 'teamviewer',
  'share otp', 'share your code', 'irs warrant', 'ceo request',
  'human resources', 'payroll update', 'act right now',
];

export const DANGEROUS_EXT_SET = new Set<string>([
  '.exe', '.bat', '.vbs', '.ps1', '.scr', '.jar', '.msi', '.cmd', '.com', '.pif',
]);

export const ARCHIVE_EXT_SET = new Set<string>(['.zip', '.rar', '.7z', '.tar', '.gz']);

export const HIGH_RISK_PHONE_PREFIXES: ReadonlyArray<string> = ['+234', '+880', '+79'];

export const KNOWN_SCAM_DOMAIN_SET = new Set<string>([
  'micros0ft-login.info',
  'micros0ft-security-update.info',
  'paypa1-account-update.xyz',
  'paypa1-security-verify.xyz',
  'wellsfarg0-update.top',
  'appleid-icloud-lock.tk',
  'bank-login-qr.xyz',
]);
