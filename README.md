# Empire Textiles — React Native App

React Native (Expo SDK 54 + TypeScript + React Navigation v7) implementation of all 13 screens for **Empire Textiles**, complete with role-based navigation (Admin & User), consistent dummy data, search/filtering, interactive drill-downs, and PDF download previews.

## Screens Included (13)

### Auth
- **Sign in** (`src/screens/auth/SignInScreen.tsx`): Admin / User segmented toggle, Firm & Financial Year pickers, demo-friendly sign-in (leave credentials blank or enter any username).

### Admin Workspace (`#1B2430` Navy header, `Home · Parties · Reports · Users · Settings`)
- **Dashboard** (`src/screens/admin/DashboardScreen.tsx`): 2×2 KPI summary cards, Needs Attention rows with detail sheets, Recent Activity feed that drills into bills & receipts, Notification bell modal.
- **Debtors & Creditors ageing** (`src/screens/admin/DebtorsAgeingScreen.tsx`): Proportional 5-segment stacked bar, bucket breakdown, party list with avg. days badges opening each party's ledger.
- **Parties** (`src/screens/admin/PartiesScreen.tsx`): Live search (name/city/GSTIN), type filter chips (`All · Debtors · Creditors · Mills · Brokers`), grade badges, credit limit bars.
- **Reports** (`src/screens/admin/ReportsScreen.tsx` & `ReportDetailScreen.tsx`): Grouped report directory with live search opening ageing reports, ledgers, or detailed tabular report previews.
- **Users & permissions** (`src/screens/admin/UsersPermissionsScreen.tsx`): Read-only user selector; tapping any user dynamically updates the `FORM ACCESS` permission matrix.
- **Company settings** (`src/screens/admin/CompanySettingsScreen.tsx`): Profile fields, GST/E-invoicing & Security `ON`/`OFF` status pills, role switch & sign-out controls.

### User Workspace (`#0F5C5A` Deep Teal header, `Home · Bills · Ledger · Stock · Dispatch`)
- **User Home** (`src/screens/user/UserHomeScreen.tsx`): Quick action tiles, `MY DAY` metrics, `DUE TODAY` bills list, sign-out button.
- **Sales bill (view)** (`src/screens/user/SalesBillViewScreen.tsx`): Line items with HSN/Qty/Rate/Unit boxes, GST calculation breakdown (`S-1043` default), tap back to browse `BillsListScreen` (bills & receipts).
- **Receipt (view)** (`src/screens/user/ReceiptViewScreen.tsx`): Hero amount card, RTGS/UTR/Reconciled status details, bill adjustment drill-down.
- **Party ledger** (`src/screens/user/PartyLedgerScreen.tsx`): Extended header with closing balance & credit limit bar, entry filter pills, brought-forward statement with voucher drill-down.
- **Stock & prices** (`src/screens/user/StockPricesScreen.tsx`): Design swatch cards with live search, category filter chips, low-stock highlights, tap for detail modal (HSN, GST, rack, shades).
- **Dispatch tracking** (`src/screens/user/DispatchTrackingScreen.tsx`): `To pack · In transit · Delivered` filter pills, 4-step progress bars, transport/LR/parcel/e-way bill grid.

## Navigation Map

```text
RootStack
├── SignIn
├── AdminApp (Bottom Tabs)
│   ├── Home -> Stack (Dashboard, DebtorsAgeing, PartyLedger, SalesBillView, ReceiptView, BillsList, ReportDetail)
│   ├── Parties -> Stack (PartiesList, PartyLedger, SalesBillView, ReceiptView)
│   ├── Reports -> Stack (ReportsHome, DebtorsAgeing, ReportDetail, PartyLedger, SalesBillView, ReceiptView)
│   ├── Users -> UsersPermissionsScreen
│   └── Settings -> CompanySettingsScreen
└── UserApp (Bottom Tabs)
    ├── Home -> Stack (UserHome, BillsList, SalesBillView, ReceiptView, PartyLedger)
    ├── Bills -> Stack (SalesBillView [default S-1043], BillsList, PartyLedger, ReceiptView)
    ├── Ledger -> Stack (PartyLedger [default Shree Ganesh Fabrics], SalesBillView, ReceiptView)
    ├── Stock -> StockPricesScreen
    └── Dispatch -> DispatchTrackingScreen
```

## Run Locally

```bash
npm install
npx expo start          # Expo Go / iOS / Android
npm run web             # Expo Web
npm run typecheck       # TypeScript check
```
