export type UserRole = 'admin' | 'user';

export type PartyType = 'Debtor' | 'Creditor' | 'Mill' | 'Broker';
export type PartyGrade = 'A' | 'B' | 'C';

export interface Party {
  id: string;
  name: string;
  city: string;
  broker: string;
  gstin: string;
  type: PartyType;
  grade: PartyGrade;
  balance: number;
  balanceSide: 'Dr' | 'Cr';
  creditLimit: number;
  avgDays: number;
  phone: string;
}

export interface AgeingBucket {
  id: string;
  label: string;
  amount: number;
  color: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  amount: number;
  kind: 'bill' | 'receipt' | 'jv';
  direction: 'dr' | 'cr';
  refId?: string;
  isPending?: boolean;
}

export interface BillItem {
  id: string;
  name: string;
  hsn: string;
  qty: number;
  rate: number;
  unit: string;
  amount: number;
}

export interface SalesBill {
  id: string;
  billNo: string;
  date: string;
  dueDate: string;
  partyId: string;
  partyName: string;
  items: BillItem[];
  grossAmount: number;
  discountPct: number;
  discountAmount: number;
  taxableValue: number;
  cgstPct: number;
  cgstAmount: number;
  sgstPct: number;
  sgstAmount: number;
  roundOff: number;
  billAmount: number;
  status: 'Due today' | 'Overdue' | 'Paid' | 'Pending';
  statusNote?: string;
  irnGenerated: boolean;
}

export interface Receipt {
  id: string;
  receiptNo: string;
  date: string;
  partyId: string;
  partyName: string;
  amount: number;
  mode: string;
  depositedIn: string;
  referenceNo: string;
  reconciled: 'PENDING' | 'RECONCILED';
  adjustments: {
    billId: string;
    billNo: string;
    billAmount: number;
    balanceRemaining: number;
    adjustedAmount: number;
  }[];
  unadjusted: number;
}

export interface StockDesign {
  id: string;
  code: string;
  quality: string;
  category: 'Georgette' | 'Chiffon' | 'Crepe' | 'Satin';
  stockPcs: number;
  lowStock: boolean;
  ratePerPc: number;
  colorHex: string;
  hsn: string;
  rack: string;
  gstPct: number;
  shades: string[];
  description: string;
}

export type DispatchTab = 'to_pack' | 'in_transit' | 'delivered';

export interface DispatchItem {
  id: string;
  partyId: string;
  partyName: string;
  billNo: string;
  billId: string;
  city: string;
  status: 'DISPATCHED' | 'PACKED' | 'DELIVERED' | 'TO PACK';
  progressSteps: 1 | 2 | 3 | 4;
  tabGroup: DispatchTab;
  transport: string;
  lrNo: string;
  lrMissing?: boolean;
  parcels: number;
  ewayBill: 'Generated' | 'Pending' | 'Not required';
}

export interface FormPermission {
  form: string;
  open: boolean;
  change: boolean;
  delete: boolean;
  add: boolean;
}

export interface AppUser {
  id: string;
  name: string;
  code: string;
  initial: string;
  subtitle: string;
  role: UserRole;
  userLevel: number;
  godown: string;
  permissions: FormPermission[];
}

export interface AttentionItem {
  id: string;
  title: string;
  subtitle: string;
  count: number;
  tone: 'red' | 'amber' | 'teal';
  icon: 'clock' | 'alert' | 'doc' | 'bank';
  detailRows: { label: string; meta: string; amount?: string }[];
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  targetType: 'bill' | 'receipt' | 'dispatch';
  targetId?: string;
}

export interface ReportColumnMeta {
  caption: string;
  field: string;
  agg: string;
  dec: number;
}

export interface ReportItem {
  id: string;
  section: string;
  title: string;
  target: 'DebtorsAgeing' | 'CreditorsAgeing' | 'PartyLedger' | 'ReportDetail';
  description: string;
  form?: string;
  setting?: string;
  reportForm?: string;
  recordSource?: string;
  subtype?: string;
  securityLevel?: number;
  summaryOnly?: boolean;
  userReport?: boolean;
  columns?: ReportColumnMeta[];
  summaryRows?: { label: string; sub: string; value: string; tone?: 'red' | 'green' | 'amber' | 'default' }[];
  totalLabel?: string;
  totalValue?: string;
}

export interface PdfPayload {
  title: string;
  fileName: string;
  subtitle: string;
  lines: { label: string; value: string }[];
  totalLabel?: string;
  totalValue?: string;
}

export interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  value?: string;
  enabled?: boolean;
}
