import { Colors } from '../theme';
import {
  ActivityItem,
  AgeingBucket,
  AppUser,
  AttentionItem,
  DispatchItem,
  LedgerEntry,
  Party,
  Receipt,
  ReportItem,
  SalesBill,
  SettingItem,
  StockDesign,
} from '../types';

import {
  EMPIRE_BANK_ACCOUNTS,
  EMPIRE_FIRM_CODES,
  EMPIRE_FORMPERM,
  EMPIRE_HSN_CODES,
  EMPIRE_SERIES_CODES,
  EMPIRE_SETTINGS_STATS,
  EMPIRE_UDRS_REPORTS,
  EmpireFormPerm,
} from './empireMetadata';
import { EMPIRE_SCHEMA_TABLE_COUNT } from '../types/empireSchema';

// Real firm short codes extracted from TABLE: settings -> MERGED TRIAL BALANCE (SVT, SKT, STT).
export const FIRMS = EMPIRE_FIRM_CODES.map((code) => `Empire · ${code}`);
export const FINANCIAL_YEARS = ['2026-27', '2025-26', '2024-25'];

// NOTE: Empire_Schema.sql contains 67 MySQL CREATE TABLE statements (DDL only, 0 INSERT rows).
// Transactional lists below (PARTIES, SALES_BILLS, RECEIPTS, LEDGER_BY_PARTY, STOCK_DESIGNS,
// DISPATCH_ITEMS) remain schema-aligned sample rows ready to connect to a live MySQL/REST API.
// Real metadata (126 UDRS reports, 102 FORMPERM forms, 4 users, 3 firm codes, 4 banks,
// 30 series codes, HSN 5407/5408) is loaded directly from ./empireMetadata.ts.

export const PARTIES: Party[] = [
  {
    id: 'p-sgf',
    name: 'Shree Ganesh Fabrics',
    city: 'Surat',
    broker: 'Mehta & Co',
    gstin: '24AABCS1429B1Z5',
    type: 'Debtor',
    grade: 'A',
    balance: 985000,
    balanceSide: 'Dr',
    creditLimit: 1200000,
    avgDays: 38,
    phone: '+91 98250 44120',
  },
  {
    id: 'p-ms',
    name: 'Mahalaxmi Sarees',
    city: 'Jaipur',
    broker: 'Direct',
    gstin: '08AAECM4521D1Z8',
    type: 'Debtor',
    grade: 'B',
    balance: 820400,
    balanceSide: 'Dr',
    creditLimit: 1200000,
    avgDays: 52,
    phone: '+91 94140 77821',
  },
  {
    id: 'p-ot',
    name: 'Om Textiles',
    city: 'Kolkata',
    broker: 'Sharma Agency',
    gstin: '19AABCO7812E1Z2',
    type: 'Debtor',
    grade: 'C',
    balance: 610800,
    balanceSide: 'Dr',
    creditLimit: 600000,
    avgDays: 71,
    phone: '+91 98300 11294',
  },
  {
    id: 'p-ac',
    name: 'Arihant Creations',
    city: 'Ahmedabad',
    broker: 'Direct',
    gstin: '24AABCA9932K1Z4',
    type: 'Debtor',
    grade: 'A',
    balance: 745000,
    balanceSide: 'Dr',
    creditLimit: 1500000,
    avgDays: 27,
    phone: '+91 98980 62310',
  },
  {
    id: 'p-rkb',
    name: 'R. K. Brothers',
    city: 'Delhi',
    broker: 'Kapoor Textiles',
    gstin: '07AABCR3341L1Z9',
    type: 'Debtor',
    grade: 'C',
    balance: 432000,
    balanceSide: 'Dr',
    creditLimit: 500000,
    avgDays: 94,
    phone: '+91 98110 88542',
  },
  {
    id: 'p-navkar',
    name: 'Navkar Weaves Pvt Ltd',
    city: 'Surat',
    broker: 'Direct',
    gstin: '24AABCN8120M1Z1',
    type: 'Debtor',
    grade: 'A',
    balance: 540000,
    balanceSide: 'Dr',
    creditLimit: 1000000,
    avgDays: 22,
    phone: '+91 98251 90342',
  },
  {
    id: 'p-bharat',
    name: 'Bharat Silk Mills',
    city: 'Bhiwandi',
    broker: 'Direct',
    gstin: '27AAACB6241F1Z7',
    type: 'Mill',
    grade: 'A',
    balance: 1142000,
    balanceSide: 'Cr',
    creditLimit: 1800000,
    avgDays: 34,
    phone: '+91 98200 31820',
  },
  {
    id: 'p-vardhman',
    name: 'Vardhman Processing',
    city: 'Surat',
    broker: 'Mehta & Co',
    gstin: '24AAACV5512G1Z3',
    type: 'Creditor',
    grade: 'B',
    balance: 924800,
    balanceSide: 'Cr',
    creditLimit: 1200000,
    avgDays: 49,
    phone: '+91 98252 77319',
  },
  {
    id: 'p-surya',
    name: 'Surya Dyeing House',
    city: 'Ichalkaranji',
    broker: 'Direct',
    gstin: '27AAACS4980P1Z6',
    type: 'Mill',
    grade: 'B',
    balance: 648000,
    balanceSide: 'Cr',
    creditLimit: 900000,
    avgDays: 41,
    phone: '+91 94220 44190',
  },
  {
    id: 'p-mehta',
    name: 'Mehta & Co',
    city: 'Surat',
    broker: 'Commission Agent',
    gstin: '24AABFM2301R1Z0',
    type: 'Broker',
    grade: 'A',
    balance: 84500,
    balanceSide: 'Cr',
    creditLimit: 250000,
    avgDays: 18,
    phone: '+91 98250 11008',
  },
  {
    id: 'p-sharma',
    name: 'Sharma Agency',
    city: 'Kolkata',
    broker: 'Commission Agent',
    gstin: '19AABFS8842Q1Z5',
    type: 'Broker',
    grade: 'A',
    balance: 52300,
    balanceSide: 'Cr',
    creditLimit: 200000,
    avgDays: 24,
    phone: '+91 98310 55920',
  },
  {
    id: 'p-laxmi',
    name: 'Laxmi Yarn Suppliers',
    city: 'Bhilwara',
    broker: 'Direct',
    gstin: '08AAACL1120H1Z2',
    type: 'Creditor',
    grade: 'A',
    balance: 398000,
    balanceSide: 'Cr',
    creditLimit: 750000,
    avgDays: 29,
    phone: '+91 94141 66712',
  },
];

export const DEBTORS_AGEING_TOTAL = 5840200;

export const DEBTORS_AGEING_BUCKETS: AgeingBucket[] = [
  { id: 'b1', label: '0–15 days', amount: 1240000, color: Colors.ageing0to15 },
  { id: 'b2', label: '16–30 days', amount: 1510000, color: Colors.ageing16to30 },
  { id: 'b3', label: '31–60 days', amount: 1460200, color: Colors.ageing31to60 },
  { id: 'b4', label: '61–90 days', amount: 930000, color: Colors.ageing61to90 },
  { id: 'b5', label: 'Above 90 days', amount: 700000, color: Colors.ageing90plus },
];

export const CREDITORS_AGEING_TOTAL = 3112800;

export const CREDITORS_AGEING_BUCKETS: AgeingBucket[] = [
  { id: 'c1', label: '0–15 days', amount: 810000, color: Colors.ageing0to15 },
  { id: 'c2', label: '16–30 days', amount: 942800, color: Colors.ageing16to30 },
  { id: 'c3', label: '31–45 days', amount: 680000, color: Colors.ageing31to60 },
  { id: 'c4', label: '46–60 days', amount: 440000, color: Colors.ageing61to90 },
  { id: 'c5', label: 'Above 60 days', amount: 240000, color: Colors.ageing90plus },
];

export const DEBTORS_AGEING_PARTIES = [
  { partyId: 'p-sgf', name: 'Shree Ganesh Fabrics', amount: 985000, avgDays: 38, tone: 'amber' as const },
  { partyId: 'p-ms', name: 'Mahalaxmi Sarees', amount: 820400, avgDays: 52, tone: 'amber' as const },
  { partyId: 'p-ac', name: 'Arihant Creations', amount: 745000, avgDays: 27, tone: 'green' as const },
  { partyId: 'p-ot', name: 'Om Textiles', amount: 610800, avgDays: 71, tone: 'red' as const },
  { partyId: 'p-rkb', name: 'R. K. Brothers', amount: 432000, avgDays: 94, tone: 'red' as const },
  { partyId: 'p-navkar', name: 'Navkar Weaves Pvt Ltd', amount: 540000, avgDays: 22, tone: 'green' as const },
];

export const CREDITORS_AGEING_PARTIES = [
  { partyId: 'p-bharat', name: 'Bharat Silk Mills', amount: 1142000, avgDays: 34, tone: 'amber' as const },
  { partyId: 'p-vardhman', name: 'Vardhman Processing', amount: 924800, avgDays: 49, tone: 'red' as const },
  { partyId: 'p-surya', name: 'Surya Dyeing House', amount: 648000, avgDays: 41, tone: 'amber' as const },
  { partyId: 'p-laxmi', name: 'Laxmi Yarn Suppliers', amount: 398000, avgDays: 29, tone: 'green' as const },
];

export const SALES_BILLS: SalesBill[] = [
  {
    id: 'b-1043',
    billNo: 'S-1043',
    date: '02-12-2026',
    dueDate: '01-01-2027',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    items: [
      { id: 'i1', name: 'Georgette print saree', hsn: '5407', qty: 120, rate: 285, unit: 'Pcs', amount: 34200 },
      { id: 'i2', name: 'Chiffon plain saree', hsn: '5407', qty: 60, rate: 240, unit: 'Pcs', amount: 14400 },
    ],
    grossAmount: 48600,
    discountPct: 2,
    discountAmount: 972,
    taxableValue: 47628,
    cgstPct: 2.5,
    cgstAmount: 1190.7,
    sgstPct: 2.5,
    sgstAmount: 1190.7,
    roundOff: 0.6,
    billAmount: 50010,
    status: 'Pending',
    irnGenerated: true,
  },
  {
    id: 'b-1042',
    billNo: 'S-1042',
    date: '02-12-2026',
    dueDate: '01-01-2027',
    partyId: 'p-ms',
    partyName: 'Mahalaxmi Sarees',
    items: [
      { id: 'i3', name: 'Crepe printed saree', hsn: '5407', qty: 150, rate: 310, unit: 'Pcs', amount: 46500 },
      { id: 'i4', name: 'Satin border saree', hsn: '5407', qty: 80, rate: 360, unit: 'Pcs', amount: 28800 },
    ],
    grossAmount: 75300,
    discountPct: 2,
    discountAmount: 1506,
    taxableValue: 73794,
    cgstPct: 2.5,
    cgstAmount: 1844.85,
    sgstPct: 2.5,
    sgstAmount: 1844.85,
    roundOff: 0.3,
    billAmount: 77484,
    status: 'Pending',
    irnGenerated: false,
  },
  {
    id: 'b-1040',
    billNo: 'S-1040',
    date: '30-11-2026',
    dueDate: '30-12-2026',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    items: [
      { id: 'i5', name: 'Georgette print saree', hsn: '5407', qty: 240, rate: 285, unit: 'Pcs', amount: 68400 },
      { id: 'i6', name: 'Crepe printed saree', hsn: '5407', qty: 180, rate: 310, unit: 'Pcs', amount: 55800 },
    ],
    grossAmount: 124200,
    discountPct: 2,
    discountAmount: 2484,
    taxableValue: 121716,
    cgstPct: 2.5,
    cgstAmount: 3042.9,
    sgstPct: 2.5,
    sgstAmount: 3042.9,
    roundOff: 0.2,
    billAmount: 128000,
    status: 'Pending',
    irnGenerated: true,
  },
  {
    id: 'b-1034',
    billNo: 'S-1034',
    date: '25-11-2026',
    dueDate: '02-12-2026',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    items: [
      { id: 'i7', name: 'Satin border saree', hsn: '5407', qty: 350, rate: 360, unit: 'Pcs', amount: 126000 },
      { id: 'i8', name: 'Chiffon plain saree', hsn: '5407', qty: 325, rate: 240, unit: 'Pcs', amount: 78000 },
    ],
    grossAmount: 204000,
    discountPct: 2,
    discountAmount: 4080,
    taxableValue: 199920,
    cgstPct: 2.5,
    cgstAmount: 4998,
    sgstPct: 2.5,
    sgstAmount: 4998,
    roundOff: 84,
    billAmount: 210000,
    status: 'Due today',
    statusNote: 'due today',
    irnGenerated: true,
  },
  {
    id: 'b-1029',
    billNo: 'S-1029',
    date: '20-11-2026',
    dueDate: '02-12-2026',
    partyId: 'p-ac',
    partyName: 'Arihant Creations',
    items: [
      { id: 'i9', name: 'Georgette print saree', hsn: '5407', qty: 490, rate: 285, unit: 'Pcs', amount: 139650 },
    ],
    grossAmount: 139650,
    discountPct: 1,
    discountAmount: 1396.5,
    taxableValue: 138253.5,
    cgstPct: 2.5,
    cgstAmount: 3456.34,
    sgstPct: 2.5,
    sgstAmount: 3456.34,
    roundOff: -166.18,
    billAmount: 145000,
    status: 'Due today',
    statusNote: 'due today',
    irnGenerated: true,
  },
  {
    id: 'b-1021',
    billNo: 'S-1021',
    date: '18-11-2026',
    dueDate: '18-12-2026',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    items: [
      { id: 'i10', name: 'Chiffon plain saree', hsn: '5407', qty: 300, rate: 240, unit: 'Pcs', amount: 72000 },
      { id: 'i11', name: 'Crepe printed saree', hsn: '5407', qty: 220, rate: 310, unit: 'Pcs', amount: 68200 },
    ],
    grossAmount: 140200,
    discountPct: 1.5,
    discountAmount: 2103,
    taxableValue: 138097,
    cgstPct: 2.5,
    cgstAmount: 3452.43,
    sgstPct: 2.5,
    sgstAmount: 3452.43,
    roundOff: -1.86,
    billAmount: 145000,
    status: 'Pending',
    irnGenerated: true,
  },
  {
    id: 'b-0987',
    billNo: 'S-0987',
    date: '26-10-2026',
    dueDate: '26-11-2026',
    partyId: 'p-ot',
    partyName: 'Om Textiles',
    items: [
      { id: 'i12', name: 'Georgette print saree', hsn: '5407', qty: 335, rate: 285, unit: 'Pcs', amount: 95475 },
    ],
    grossAmount: 95475,
    discountPct: 1.5,
    discountAmount: 1432.13,
    taxableValue: 94042.87,
    cgstPct: 2.5,
    cgstAmount: 2351.07,
    sgstPct: 2.5,
    sgstAmount: 2351.07,
    roundOff: -245.01,
    billAmount: 98500,
    status: 'Overdue',
    statusNote: '6 days overdue',
    irnGenerated: true,
  },
];

export const RECEIPTS: Receipt[] = [
  {
    id: 'r-3318',
    receiptNo: 'R-3318',
    date: '02-12-2026',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    amount: 150000,
    mode: 'RTGS',
    depositedIn: 'Main current account',
    referenceNo: '[UTR NO.]',
    reconciled: 'PENDING',
    adjustments: [
      {
        billId: 'b-1034',
        billNo: 'S-1034',
        billAmount: 210000,
        balanceRemaining: 60000,
        adjustedAmount: 150000,
      },
    ],
    unadjusted: 0,
  },
  {
    id: 'r-3310',
    receiptNo: 'R-3310',
    date: '22-11-2026',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    amount: 200000,
    mode: 'RTGS',
    depositedIn: 'Main current account',
    referenceNo: 'HDFCR5202611220841',
    reconciled: 'RECONCILED',
    adjustments: [
      {
        billId: 'b-1021',
        billNo: 'S-1021',
        billAmount: 145000,
        balanceRemaining: 0,
        adjustedAmount: 145000,
      },
    ],
    unadjusted: 55000,
  },
  {
    id: 'r-3306',
    receiptNo: 'R-3306',
    date: '19-11-2026',
    partyId: 'p-ac',
    partyName: 'Arihant Creations',
    amount: 110000,
    mode: 'NEFT',
    depositedIn: 'HDFC CC account',
    referenceNo: 'ICICN26323194810',
    reconciled: 'RECONCILED',
    adjustments: [
      {
        billId: 'b-1029',
        billNo: 'S-1029',
        billAmount: 145000,
        balanceRemaining: 35000,
        adjustedAmount: 110000,
      },
    ],
    unadjusted: 0,
  },
];

export const LEDGER_BY_PARTY: Record<string, { broughtForward: number; entries: LedgerEntry[] }> = {
  'p-sgf': {
    broughtForward: 710000,
    entries: [
      {
        id: 'l1',
        date: '18 Nov',
        title: 'Sales bill S-1021',
        subtitle: 'Balance ₹8,55,000 Dr',
        amount: 145000,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1021',
        isPending: true,
      },
      {
        id: 'l2',
        date: '22 Nov',
        title: 'Receipt R-3310 · RTGS',
        subtitle: 'Balance ₹6,55,000 Dr',
        amount: 200000,
        kind: 'receipt',
        direction: 'cr',
        refId: 'r-3310',
      },
      {
        id: 'l3',
        date: '25 Nov',
        title: 'Sales bill S-1034',
        subtitle: 'Balance ₹8,65,000 Dr',
        amount: 210000,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1034',
        isPending: true,
      },
      {
        id: 'l4',
        date: '27 Nov',
        title: 'Discount JV',
        subtitle: 'Balance ₹8,57,000 Dr',
        amount: 8000,
        kind: 'jv',
        direction: 'cr',
      },
      {
        id: 'l5',
        date: '30 Nov',
        title: 'Sales bill S-1040',
        subtitle: 'Balance ₹9,85,000 Dr',
        amount: 128000,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1040',
        isPending: true,
      },
    ],
  },
  'p-ms': {
    broughtForward: 682916,
    entries: [
      {
        id: 'lm1',
        date: '14 Nov',
        title: 'Sales bill S-1012',
        subtitle: 'Balance ₹8,42,916 Dr',
        amount: 160000,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1042',
        isPending: true,
      },
      {
        id: 'lm2',
        date: '24 Nov',
        title: 'Receipt R-3312 · NEFT',
        subtitle: 'Balance ₹7,42,916 Dr',
        amount: 100000,
        kind: 'receipt',
        direction: 'cr',
        refId: 'r-3306',
      },
      {
        id: 'lm3',
        date: '02 Dec',
        title: 'Sales bill S-1042',
        subtitle: 'Balance ₹8,20,400 Dr',
        amount: 77484,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1042',
        isPending: true,
      },
    ],
  },
  'p-ot': {
    broughtForward: 512300,
    entries: [
      {
        id: 'lo1',
        date: '26 Oct',
        title: 'Sales bill S-0987',
        subtitle: 'Balance ₹6,10,800 Dr',
        amount: 98500,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-0987',
        isPending: true,
      },
    ],
  },
  'p-ac': {
    broughtForward: 600000,
    entries: [
      {
        id: 'la1',
        date: '19 Nov',
        title: 'Receipt R-3306 · NEFT',
        subtitle: 'Balance ₹4,90,000 Dr',
        amount: 110000,
        kind: 'receipt',
        direction: 'cr',
        refId: 'r-3306',
      },
      {
        id: 'la2',
        date: '20 Nov',
        title: 'Sales bill S-1029',
        subtitle: 'Balance ₹6,35,000 Dr',
        amount: 145000,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1029',
        isPending: true,
      },
      {
        id: 'la3',
        date: '29 Nov',
        title: 'Sales bill S-1038',
        subtitle: 'Balance ₹7,45,000 Dr',
        amount: 110000,
        kind: 'bill',
        direction: 'dr',
        refId: 'b-1029',
        isPending: true,
      },
    ],
  },
};

export const STOCK_DESIGNS: StockDesign[] = [
  {
    id: 'st-1',
    code: 'D-4821',
    quality: 'Georgette print',
    category: 'Georgette',
    stockPcs: 340,
    lowStock: false,
    ratePerPc: 285,
    colorHex: '#D9A441',
    hsn: '5407',
    rack: 'Rack A-14',
    gstPct: 5,
    shades: ['Mustard', 'Marigold', 'Ochre', 'Rust'],
    description: '6.3m cut with running blouse piece · Soft floral rotary print',
  },
  {
    id: 'st-2',
    code: 'D-4822',
    quality: 'Georgette print',
    category: 'Georgette',
    stockPcs: 215,
    lowStock: false,
    ratePerPc: 285,
    colorHex: '#B85C7A',
    hsn: '5407',
    rack: 'Rack A-15',
    gstPct: 5,
    shades: ['Rose', 'Berry', 'Mauve', 'Plum'],
    description: '6.3m cut with running blouse piece · Geometric digital print',
  },
  {
    id: 'st-3',
    code: 'D-3107',
    quality: 'Chiffon plain',
    category: 'Chiffon',
    stockPcs: 480,
    lowStock: false,
    ratePerPc: 240,
    colorHex: '#4F8F8B',
    hsn: '5407',
    rack: 'Rack B-03',
    gstPct: 5,
    shades: ['Teal', 'Seafoam', 'Peacock', 'Mint'],
    description: '6.3m weightless dyed chiffon · Lace-ready finished selvedge',
  },
  {
    id: 'st-4',
    code: 'D-5510',
    quality: 'Crepe printed',
    category: 'Crepe',
    stockPcs: 126,
    lowStock: true,
    ratePerPc: 310,
    colorHex: '#6B6FA8',
    hsn: '5407',
    rack: 'Rack C-09',
    gstPct: 5,
    shades: ['Indigo', 'Slate', 'Periwinkle'],
    description: 'Heavy moss crepe 6.3m saree · Low stock reorder threshold 150 pcs',
  },
  {
    id: 'st-5',
    code: 'D-2204',
    quality: 'Satin border',
    category: 'Satin',
    stockPcs: 92,
    lowStock: true,
    ratePerPc: 360,
    colorHex: '#A5B86B',
    hsn: '5407',
    rack: 'Rack D-02',
    gstPct: 5,
    shades: ['Olive', 'Pistachio', 'Sage'],
    description: 'Premium satin weave with 3-inch zari border · Festival line',
  },
];

export const DISPATCH_ITEMS: DispatchItem[] = [
  {
    id: 'd-1',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    billNo: 'S-1043',
    billId: 'b-1043',
    city: 'Surat',
    status: 'DISPATCHED',
    progressSteps: 3,
    tabGroup: 'in_transit',
    transport: 'Shree Sai Roadlines',
    lrNo: '48213',
    parcels: 6,
    ewayBill: 'Generated',
  },
  {
    id: 'd-2',
    partyId: 'p-ms',
    partyName: 'Mahalaxmi Sarees',
    billNo: 'S-1042',
    billId: 'b-1042',
    city: 'Jaipur',
    status: 'PACKED',
    progressSteps: 2,
    tabGroup: 'in_transit',
    transport: 'Gujarat Parcel Service',
    lrNo: 'Not received yet',
    lrMissing: true,
    parcels: 4,
    ewayBill: 'Pending',
  },
  {
    id: 'd-3',
    partyId: 'p-ac',
    partyName: 'Arihant Creations',
    billNo: 'S-1038',
    billId: 'b-1029',
    city: 'Ahmedabad',
    status: 'DELIVERED',
    progressSteps: 4,
    tabGroup: 'in_transit',
    transport: 'Shree Sai Roadlines',
    lrNo: '48177',
    parcels: 3,
    ewayBill: 'Generated',
  },
  {
    id: 'd-4',
    partyId: 'p-ot',
    partyName: 'Om Textiles',
    billNo: 'S-1044',
    billId: 'b-0987',
    city: 'Kolkata',
    status: 'TO PACK',
    progressSteps: 1,
    tabGroup: 'to_pack',
    transport: 'Bharat Roadways',
    lrNo: 'Not received yet',
    lrMissing: true,
    parcels: 5,
    ewayBill: 'Pending',
  },
  {
    id: 'd-5',
    partyId: 'p-navkar',
    partyName: 'Navkar Weaves Pvt Ltd',
    billNo: 'S-1045',
    billId: 'b-1040',
    city: 'Surat',
    status: 'TO PACK',
    progressSteps: 1,
    tabGroup: 'to_pack',
    transport: 'Local Tempo',
    lrNo: 'Not received yet',
    lrMissing: true,
    parcels: 2,
    ewayBill: 'Not required',
  },
  {
    id: 'd-6',
    partyId: 'p-rkb',
    partyName: 'R. K. Brothers',
    billNo: 'S-1031',
    billId: 'b-1021',
    city: 'Delhi',
    status: 'DELIVERED',
    progressSteps: 4,
    tabGroup: 'delivered',
    transport: 'V-Trans India',
    lrNo: '48092',
    parcels: 7,
    ewayBill: 'Generated',
  },
  {
    id: 'd-7',
    partyId: 'p-sgf',
    partyName: 'Shree Ganesh Fabrics',
    billNo: 'S-1021',
    billId: 'b-1021',
    city: 'Surat',
    status: 'DELIVERED',
    progressSteps: 4,
    tabGroup: 'delivered',
    transport: 'Shree Sai Roadlines',
    lrNo: '47984',
    parcels: 4,
    ewayBill: 'Generated',
  },
];

// Helper matching MS Access FORMPERM semantics:
// level 0 with no explicit user list = allowed; otherwise userLevel >= level OR user.code in list.
export function checkFormPerm(
  fp: EmpireFormPerm,
  userCode: string,
  userLevel: number,
  action: 'open' | 'change' | 'delete' | 'insert',
): boolean {
  const code = userCode.toUpperCase();
  const level =
    action === 'open'
      ? fp.openLevel
      : action === 'change'
        ? fp.changeLevel
        : action === 'delete'
          ? fp.deleteLevel
          : fp.insertLevel;
  const users =
    action === 'open'
      ? fp.openUsers
      : action === 'change'
        ? fp.changeUsers
        : action === 'delete'
          ? fp.deleteUsers
          : fp.insertUsers;

  if (action !== 'open' && !checkFormPerm(fp, userCode, userLevel, 'open')) {
    return false;
  }
  if (users.includes(code)) return true;
  if (level === 0) return users.length === 0;
  return userLevel >= level;
}

// Key forms surfaced by default in Users & Permissions (includes all restricted FORMPERM rows).
export const KEY_FORMPERM_NAMES: readonly string[] = [
  'CONFIG',
  'ATYPE',
  'SERIES',
  'ERRORCHECK',
  'TEMPSETTINGS',
  'SALEBILLTRN',
  'SALEBILLNEW',
  'SALEBILLVA',
  'SALEBILLVARSHA',
  'SALEBILLVF',
  'SALEREC',
  'MASTER',
];

function buildUserPermissions(userCode: string, userLevel: number) {
  const lookup = new Map(EMPIRE_FORMPERM.map((f) => [f.formName.toUpperCase(), f]));
  return KEY_FORMPERM_NAMES.map((fn) => lookup.get(fn))
    .filter((fp): fp is EmpireFormPerm => !!fp)
    .map((fp) => ({
      form: fp.caption || fp.formName,
      open: checkFormPerm(fp, userCode, userLevel, 'open'),
      change: checkFormPerm(fp, userCode, userLevel, 'change'),
      delete: checkFormPerm(fp, userCode, userLevel, 'delete'),
      add: checkFormPerm(fp, userCode, userLevel, 'insert'),
    }));
}

// Real users extracted from TABLE: FORMPERM (OPEN/CHANGE/DELETE/INSERT user lists).
export const APP_USERS: AppUser[] = [
  {
    id: 'u-arvind',
    name: 'Arvind',
    code: 'ARVIND',
    initial: 'A',
    subtitle: 'Admin · Config, Series & Delete access',
    role: 'admin',
    userLevel: 6,
    godown: 'All godowns (SVT / SKT / STT)',
    permissions: buildUserPermissions('ARVIND', 6),
  },
  {
    id: 'u-dipak',
    name: 'Dipak',
    code: 'DIPAK',
    initial: 'D',
    subtitle: 'Manager · ATYPE, Series & Billing',
    role: 'user',
    userLevel: 5,
    godown: 'Main godown',
    permissions: buildUserPermissions('DIPAK', 5),
  },
  {
    id: 'u-rajiv',
    name: 'Rajiv',
    code: 'RAJIV',
    initial: 'R',
    subtitle: 'Accounts · Error check & Ledgers',
    role: 'user',
    userLevel: 2,
    godown: 'Head office',
    permissions: buildUserPermissions('RAJIV', 2),
  },
  {
    id: 'u-ravi-swami',
    name: 'Ravi Swami',
    code: 'RAVI SWAMI',
    initial: 'S',
    subtitle: 'Billing & Dispatch · Error check',
    role: 'user',
    userLevel: 2,
    godown: 'Main godown',
    permissions: buildUserPermissions('RAVI SWAMI', 2),
  },
];

export const ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: 'att-1',
    title: 'Creditor bills above 45 days',
    subtitle: 'MSME payment limit',
    count: 14,
    tone: 'red',
    icon: 'clock',
    detailRows: [
      { label: 'Vardhman Processing', meta: 'Bill VP-812 · 54 days', amount: '₹3,24,000' },
      { label: 'Bharat Silk Mills', meta: 'Bill BS-449 · 49 days', amount: '₹2,85,500' },
      { label: 'Surya Dyeing House', meta: 'Bill SD-210 · 47 days', amount: '₹1,42,800' },
    ],
  },
  {
    id: 'att-2',
    title: 'Disputed bills',
    subtitle: 'Open dispute remarks',
    count: 3,
    tone: 'amber',
    icon: 'alert',
    detailRows: [
      { label: 'Om Textiles · S-0987', meta: 'Shade variation claim on 12 pcs', amount: '₹98,500' },
      { label: 'R. K. Brothers · S-0962', meta: 'Short receipt reported in parcel 3', amount: '₹64,200' },
      { label: 'Mahalaxmi Sarees · S-1004', meta: 'Rate difference vs broker note', amount: '₹1,12,000' },
    ],
  },
  {
    id: 'att-3',
    title: 'E-invoice (IRN) pending',
    subtitle: 'Bills saved without IRN',
    count: 5,
    tone: 'teal',
    icon: 'doc',
    detailRows: [
      { label: 'Sales bill S-1042', meta: 'Mahalaxmi Sarees · Saved 10:42', amount: '₹77,484' },
      { label: 'Sales bill S-1041', meta: 'Navkar Weaves · Saved 09:18', amount: '₹54,200' },
      { label: 'Sales bill S-1039', meta: 'R. K. Brothers · Portal timeout', amount: '₹88,400' },
    ],
  },
  {
    id: 'att-4',
    title: 'Cheques to reconcile',
    subtitle: 'Bank reconciliation',
    count: 8,
    tone: 'teal',
    icon: 'bank',
    detailRows: [
      { label: 'Receipt R-3318 · RTGS', meta: 'Shree Ganesh Fabrics · UTR pending', amount: '₹1,50,000' },
      { label: 'Receipt R-3316 · Cheque', meta: 'Mahalaxmi Sarees · Chq #044192', amount: '₹85,000' },
      { label: 'Receipt R-3314 · Cheque', meta: 'Om Textiles · Clearing tomorrow', amount: '₹60,000' },
    ],
  },
];

export const RECENT_ACTIVITIES: ActivityItem[] = [
  { id: 'act-1', text: 'Dipak saved sales bill S-1042', time: '10:42', targetType: 'bill', targetId: 'b-1042' },
  { id: 'act-2', text: 'Rajiv added receipt R-3318', time: '10:15', targetType: 'receipt', targetId: 'r-3318' },
  { id: 'act-3', text: 'Ravi Swami updated LR details on case 218', time: '09:50', targetType: 'dispatch' },
  { id: 'act-4', text: 'Arvind reviewed e-way bill for S-1043', time: '09:24', targetType: 'bill', targetId: 'b-1043' },
  { id: 'act-5', text: 'Auto backup completed to cloud vault', time: '09:00', targetType: 'dispatch' },
];

// Optional rich sample summaries attached to matching real UDRS report settings
const SAMPLE_REPORT_SUMMARIES: Record<
  string,
  Pick<ReportItem, 'summaryRows' | 'totalLabel' | 'totalValue' | 'target'>
> = {
  'OUTSTANDING BILLS WITH INT.': {
    target: 'ReportDetail',
    summaryRows: [
      { label: 'R. K. Brothers · S-0941', sub: '94 days overdue · Int. ₹20,030', value: '₹4,32,000', tone: 'red' },
      { label: 'Om Textiles · S-0987', sub: '71 days overdue · Int. ₹21,384', value: '₹6,10,800', tone: 'red' },
      { label: 'Mahalaxmi Sarees · S-1004', sub: '52 days · Int. ₹12,684', value: '₹8,20,400', tone: 'amber' },
      { label: 'Shree Ganesh Fabrics · S-1021', sub: '38 days · Grace period', value: '₹9,85,000', tone: 'default' },
    ],
    totalLabel: 'Total interest accrued (sample)',
    totalValue: '₹54,098',
  },
  'SALES REGISTER': {
    target: 'ReportDetail',
    summaryRows: [
      { label: 'S-1043 · Shree Ganesh Fabrics', sub: '02-12-2026 · 180 pcs · IRN ✓', value: '₹50,010', tone: 'green' },
      { label: 'S-1042 · Mahalaxmi Sarees', sub: '02-12-2026 · 230 pcs · IRN pending', value: '₹77,484', tone: 'amber' },
      { label: 'S-1040 · Shree Ganesh Fabrics', sub: '30-11-2026 · 420 pcs · IRN ✓', value: '₹1,28,000', tone: 'green' },
      { label: 'S-1034 · Shree Ganesh Fabrics', sub: '25-11-2026 · 675 pcs · IRN ✓', value: '₹2,10,000', tone: 'green' },
    ],
    totalLabel: 'Register total (sample)',
    totalValue: '₹4,65,494',
  },
  'MONTHLY SALES / PURCHASE ANALYSIS': {
    target: 'ReportDetail',
    summaryRows: [
      { label: 'November 2026', sub: 'Purchase ₹18.4L · Margin 14.2%', value: '₹34,20,000', tone: 'green' },
      { label: 'October 2026 (Diwali peak)', sub: 'Purchase ₹26.8L · Margin 15.8%', value: '₹48,90,500', tone: 'green' },
      { label: 'September 2026', sub: 'Purchase ₹16.2L · Margin 13.6%', value: '₹29,75,000', tone: 'default' },
      { label: 'August 2026', sub: 'Purchase ₹14.9L · Margin 12.9%', value: '₹24,60,200', tone: 'default' },
    ],
    totalLabel: 'Q2–Q3 cumulative sales (sample)',
    totalValue: '₹1,37,45,700',
  },
  'GREY PURCHASE REGISTER': {
    target: 'ReportDetail',
    summaryRows: [
      { label: 'GP-412 · Bharat Silk Mills', sub: '28-11-2026 · 12,400 mtrs · Georgette', value: '₹6,44,800', tone: 'default' },
      { label: 'GP-409 · Laxmi Yarn Suppliers', sub: '24-11-2026 · 8,200 mtrs · Chiffon', value: '₹3,98,000', tone: 'default' },
      { label: 'GP-405 · Bharat Silk Mills', sub: '19-11-2026 · 9,600 mtrs · Crepe', value: '₹4,97,200', tone: 'default' },
    ],
    totalLabel: 'Grey purchases (sample)',
    totalValue: '₹15,40,000',
  },
  'MILL RECEIPT REGISTER': {
    target: 'ReportDetail',
    summaryRows: [
      { label: 'MI-219 · Vardhman Processing', sub: 'Lot 88 · 42 takas · Shortage 1.2%', value: '₹2,18,400', tone: 'default' },
      { label: 'MI-214 · Surya Dyeing House', sub: 'Lot 84 · 36 takas · Shortage 0.8%', value: '₹1,76,200', tone: 'default' },
      { label: 'MI-208 · Vardhman Processing', sub: 'Lot 79 · 55 takas · Shortage 1.9%', value: '₹2,94,000', tone: 'amber' },
    ],
    totalLabel: 'Processed inward (sample)',
    totalValue: '₹6,88,600',
  },
  'GSTR-1 B2B': {
    target: 'ReportDetail',
    summaryRows: [
      { label: 'B2B Invoices (142)', sub: 'CGST ₹4.1L · SGST ₹4.1L · IGST ₹6.9L', value: '₹3,02,40,000', tone: 'green' },
      { label: 'Credit / Debit Notes (6)', sub: 'Rate difference & returns', value: '− ₹3,18,400', tone: 'amber' },
      { label: 'HSN 5407 / 5408 summary', sub: 'Synthetic woven fabrics · 5% GST', value: '₹2,99,21,600', tone: 'default' },
    ],
    totalLabel: 'Net tax liability (sample)',
    totalValue: '₹14,96,080',
  },
  'CREDITORS AGEING MSME (ABOVE 45 DAYS)': {
    target: 'CreditorsAgeing',
  },
};

function resolveReportTarget(u: (typeof EMPIRE_UDRS_REPORTS)[number]): ReportItem['target'] {
  const s = u.setting.toUpperCase();
  const f = u.form.toUpperCase();
  if (s === 'DEBTORS AGEING ANALYSIS' || (f === 'SOUTSTANDING' && s.includes('DEBTORS') && s.includes('AGEING'))) {
    return 'DebtorsAgeing';
  }
  if (s === 'CREDITORS AGEING ANALYSIS' || (f === 'POUTSTANDING' && s.includes('CREDITORS') && s.includes('AGEING'))) {
    return 'CreditorsAgeing';
  }
  if (s === 'DETAILED LEDGERS' || (f === 'RDLEDGER' && s === 'LEDGER')) {
    return 'PartyLedger';
  }
  return 'ReportDetail';
}

const PINNED_SECTIONS = [
  'OUTSTANDING & PAYMENT REPORTS',
  'LEDGERS & AGEING',
  'GST & COMPLIANCE',
  'SALES, DISPATCH & INVENTORY',
  'STOCK & PRICE LISTS',
  'GREY, MILLS & ORDERS',
  'MILL RECEIPT & COSTING',
  'DOCUMENTS & COVERING LETTERS',
  'MASTERS & QUICK REPORTS',
  'AUDIT & USER WORK',
];

// All 126 real UDRS reports from Empire_Report_Settings.txt + visible column schemas from TABLE: settings
export const REPORTS_LIST: ReportItem[] = [
  ...EMPIRE_UDRS_REPORTS.map((u) => {
    const sample = SAMPLE_REPORT_SUMMARIES[u.setting.toUpperCase()];
    const target = sample?.target ?? resolveReportTarget(u);
    const colCount = u.columns.length;
    const descParts = [u.form, colCount > 0 ? `${colCount} cols` : 'custom layout'];
    if (u.subtype) descParts.push(u.subtype);
    if (u.remark) descParts.push(u.remark);
    return {
      id: u.id,
      section: u.section,
      title: u.title,
      target,
      description: descParts.join(' · '),
      form: u.form,
      setting: u.setting,
      reportForm: u.reportForm,
      recordSource: u.recordSource,
      subtype: u.subtype,
      securityLevel: u.securityLevel,
      summaryOnly: u.summaryOnly,
      userReport: u.userReport,
      columns: u.columns,
      ...(sample?.summaryRows
        ? {
            summaryRows: sample.summaryRows,
            totalLabel: sample.totalLabel,
            totalValue: sample.totalValue,
          }
        : {}),
    };
  }),
].sort((a, b) => {
  const sa = PINNED_SECTIONS.indexOf(a.section);
  const sb = PINNED_SECTIONS.indexOf(b.section);
  if (sa !== sb) return (sa === -1 ? 99 : sa) - (sb === -1 ? 99 : sb);
  // Pin drill-down & sample-enriched reports to the top of each section
  const pa = a.target !== 'ReportDetail' || a.summaryRows ? 0 : 1;
  const pb = b.target !== 'ReportDetail' || b.summaryRows ? 0 : 1;
  if (pa !== pb) return pa - pb;
  return a.title.localeCompare(b.title);
});

export const COMPANY_PROFILE_SETTINGS: SettingItem[] = [
  { id: 'cp1', title: 'Active firm', value: EMPIRE_FIRM_CODES.join(' · ') },
  { id: 'cp2', title: 'Active banks', value: `${EMPIRE_BANK_ACCOUNTS.length} configured` },
  { id: 'cp3', title: 'HSN codes', value: EMPIRE_HSN_CODES.join(', ') },
  { id: 'cp4', title: 'Voucher series', value: `${EMPIRE_SERIES_CODES.length} series` },
];

export const GST_SETTINGS: SettingItem[] = [
  { id: 'g1', title: 'GST billing', subtitle: `Tax columns · HSN ${EMPIRE_HSN_CODES.join(', ')}`, enabled: true },
  { id: 'g2', title: 'E-invoice (IRN)', subtitle: 'Schema table: BILLS_einv', enabled: true },
  { id: 'g3', title: 'E-way bill & LR details', subtitle: 'Schema table: BILLS_lr & TRANSPORTS', enabled: true },
  { id: 'g4', title: 'TDS / 194Q on net', subtitle: 'UDRS includes TDS, TCS & 194Q reports', enabled: false },
];

export const SECURITY_SETTINGS: SettingItem[] = [
  { id: 's1', title: 'MySQL schema loaded', subtitle: `Empire_Schema.sql · ${EMPIRE_SCHEMA_TABLE_COUNT} tables (DDL only)`, enabled: true },
  { id: 's2', title: 'Report metadata loaded', subtitle: `${EMPIRE_SETTINGS_STATS.udrsCount} UDRS · ${EMPIRE_SETTINGS_STATS.formPermCount} FORMPERM · ${EMPIRE_SETTINGS_STATS.settingsRowCount} cols`, enabled: true },
  { id: 's3', title: 'Credentials excluded', subtitle: 'SMTP & bank numbers stripped on import', enabled: true },
];
