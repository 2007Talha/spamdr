import type { ComponentType } from 'react';
import {
  Globe,
  Mail,
  MessageSquare,
  ShieldAlert,
  QrCode,
  FileCheck,
  PhoneCall,
  Image as ImageIcon,
} from 'lucide-react';
import type { ScanType } from '@/types';

export interface ScanTabConfig {
  id: ScanType;
  label: string;
  icon: ComponentType<{ className?: string }>;
  placeholder: string;
  sample: string;
  safeSample: string;
}

export const SCAN_TABS: ReadonlyArray<ScanTabConfig> = [
  {
    id: 'url',
    label: 'Fraudulent Website',
    icon: Globe,
    placeholder: 'Paste website URL e.g. https://micros0ft-security.info/login',
    sample: 'https://paypa1-account-update.xyz/verify',
    safeSample: 'https://github.com/trending',
  },
  {
    id: 'email',
    label: 'Suspicious Email',
    icon: Mail,
    placeholder: 'Paste email headers or message body...',
    sample:
      'From: PayPal Support <billing@paypalsafety-verify.net>\nSubject: URGENT: Account Suspended\nspf=fail\nYour account is locked. Verify within 24 hours at http://bit.ly/verify-pay',
    safeSample: 'From: Team Updates <updates@github.com>\nSubject: Weekly digest summary',
  },
  {
    id: 'sms',
    label: 'Phishing Message',
    icon: MessageSquare,
    placeholder: 'Paste SMS, WhatsApp, or DM message...',
    sample:
      'URGENT: Your Bank account ending 4912 is blocked! Share OTP 849201 immediately to avoid suspension.',
    safeSample: 'Reminder: Your dental appointment is confirmed for tomorrow at 10:00 AM.',
  },
  {
    id: 'social',
    label: 'Fake Offer / Social Eng.',
    icon: ShieldAlert,
    placeholder: 'Paste suspicious giveaway, crypto offer, or authority pretext...',
    sample:
      'Congratulations! You won a $5,000 bonus. Keep this confidential and buy two gift card codes right now to claim reward.',
    safeSample: 'Hi team, please find the Q3 project schedule attached on our internal portal.',
  },
  {
    id: 'qr',
    label: 'QR Payload',
    icon: QrCode,
    placeholder: 'Paste decoded QR destination URL or text...',
    sample: 'https://bank-login-qr.xyz/auth',
    safeSample: 'WIFI:S:OfficeGuest;T:WPA;P:Welcome2026;;',
  },
  {
    id: 'file',
    label: 'Attachment Risk',
    icon: FileCheck,
    placeholder: 'Select a file or type attachment filename (e.g. invoice.docm)...',
    sample: 'invoice_march_unpaid.docm',
    safeSample: 'quarterly_report_2026.pdf',
  },
  {
    id: 'phone',
    label: 'Phone Caller',
    icon: PhoneCall,
    placeholder: 'Enter caller phone number e.g. +1 888-234-9012',
    sample: '+234 812 999 1234',
    safeSample: '+1 415 555 0198',
  },
  {
    id: 'image',
    label: 'Screenshot OCR Text',
    icon: ImageIcon,
    placeholder: 'Paste text extracted from a suspicious screenshot...',
    sample:
      'URGENT: ELECTRICITY BILL UNPAID. Power disconnects tonight! Verify at http://utility-pay-now.xyz',
    safeSample: 'Receipt #4012 - Thank you for visiting City Bookstore.',
  },
];
