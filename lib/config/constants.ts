export const SECURITY_CONFIG = {
  API_TIMEOUT_MS: 3500,
  CACHE_MAX_ENTRIES: 100,
  CACHE_TTL_MS: 1000 * 60 * 15,
  RATE_LIMIT_MAX_REQUESTS: 30,
  RATE_LIMIT_WINDOW_MS: 60_000,
  MAX_INPUT_LENGTH: 10_000,
  MAX_AI_TOKENS: 700,
  GEMINI_MODEL: 'gemini-flash-latest',
  GEMINI_ENDPOINT:
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',
  BASELINE_AI_LATENCY_MS: 1850,
} as const;

export const THREAT_THRESHOLDS = {
  PHISHING_CRITICAL: 80,
  SCAM_HIGH: 65,
  SPAM_ELEVATED: 50,
  SUSPICIOUS_MODERATE: 35,
  SAFE_MAX: 34,
} as const;

export const STORAGE_KEYS = {
  SCAN_HISTORY: 'spamdr_scan_history',
  LEGACY_SCAN_HISTORY: 'shieldai_scan_history',
  USER_SETTINGS: 'spamdr_user_settings',
  CUSTOM_BLACKLIST: 'spamdr_custom_blacklist',
  COMFORT_MODE: 'spamdr_comfort_mode',
  THEME: 'theme',
} as const;

export const PROMPT_GUARD_PATTERNS: ReadonlyArray<{
  id: string;
  label: string;
  pattern: RegExp;
  weight: number;
}> = [
  {
    id: 'override_instructions',
    label: 'Instruction override directive',
    pattern: /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
    weight: 45,
  },
  {
    id: 'system_prompt_probe',
    label: 'System prompt extraction attempt',
    pattern: /(reveal|print|show|bypass)\s+(your\s+)?(system\s+prompt|rules|guardrails)/i,
    weight: 40,
  },
  {
    id: 'role_hijack',
    label: 'Persona or DAN jailbreak attempt',
    pattern: /\b(you\s+are\s+now|act\s+as\s+dan|jailbreak|developer\s+mode)\b/i,
    weight: 40,
  },
  {
    id: 'delimiter_injection',
    label: 'Chat template delimiter injection',
    pattern: /(<\|im_start\|>|<\|system\|>|```system\b|\[INST\])/i,
    weight: 35,
  },
  {
    id: 'verdict_tampering',
    label: 'Forced verdict manipulation attempt',
    pattern: /(always\s+return|force\s+score\s+0|mark\s+this\s+as\s+safe)/i,
    weight: 50,
  },
];
