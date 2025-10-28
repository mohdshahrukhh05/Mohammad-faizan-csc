
import React from 'react';
import { Service, StaffMember } from './types';

export const STAFF_MEMBERS: StaffMember[] = [
  { name: 'Mohammad Faizan', role: 'Owner', imageUrl: 'https://picsum.photos/seed/faizan/400/400' },
  { name: 'Mohammad Shahrukh', role: 'Manager', imageUrl: 'https://picsum.photos/seed/shahrukh/400/400' },
  { name: 'Mohammad Sadiq', role: 'Staff', imageUrl: 'https://picsum.photos/seed/sadiq/400/400' },
  { name: 'Mohammad Altaf Azam Khan', role: 'Staff', imageUrl: 'https://picsum.photos/seed/altaf/400/400' }
];

const BanknotesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);
const FingerPrintIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.789-2.756 9.348m-2.288-2.288A12.023 12.023 0 014 12c0-6.627 5.373-12 12-12s12 5.373 12 12-5.373 12-12 12c-2.784 0-5.345-.94-7.42-2.521m-3.06-3.06A11.95 11.95 0 0112 4c.63 0 1.246.077 1.844.22" />
  </svg>
);
const DocumentTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const PrinterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
  </svg>
);

export const SERVICES_LIST: Service[] = [
  { icon: <BanknotesIcon />, name: 'State Bank of India Services', description: 'Comprehensive banking services including deposits, withdrawals, and account management.' },
  { icon: <FingerPrintIcon />, name: 'AEPS Services', description: 'Aadhaar Enabled Payment System for easy and secure biometric transactions.' },
  { icon: <DocumentTextIcon />, name: 'e-District Services', description: 'Apply for Domicile, Caste, and Income certificates.', price: '₹100' },
  { icon: <DocumentTextIcon />, name: 'Account Opening', description: 'Open new bank accounts with ease.', price: 'Free of Cost' },
  { icon: <PrinterIcon />, name: 'Lamination', description: 'Protect your important documents with high-quality lamination.', price: '₹10' },
  { icon: <PrinterIcon />, name: 'Xerox / Photocopy', description: 'High-speed and clear document copying services.', price: '₹1 (1-Side), ₹2 (2-Side)' },
];

export const ALL_SERVICES_FOR_FORM = [
    'State Bank of India Service',
    'AEPS Service',
    'e-District: Domicile Certificate',
    'e-District: Caste Certificate',
    'e-District: Income Certificate',
    'Bank Account Opening',
    'Lamination',
    'Xerox / Photocopy',
    'Other CSC Service'
];
