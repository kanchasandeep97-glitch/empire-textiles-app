// Auto-generated from /home/user/uploads/Empire_Report_Settings.txt
// Sensitive values (SMTP credentials, email addresses, bank account numbers) were strictly excluded.

export interface EmpireReportColumn {
  caption: string;
  field: string;
  agg: string;
  dec: number;
}

export interface EmpireUdrsReport {
  id: string;
  form: string;
  setting: string;
  title: string;
  rawTitle: string;
  reportForm: string;
  section: string;
  recordSource: string;
  subtype: string;
  remark: string;
  securityLevel: number;
  summaryOnly: boolean;
  userReport: boolean;
  columns: EmpireReportColumn[];
}

export interface EmpireFormPerm {
  formName: string;
  caption: string;
  subformName: string;
  openLevel: number;
  changeLevel: number;
  deleteLevel: number;
  insertLevel: number;
  openUsers: string[];
  changeUsers: string[];
  deleteUsers: string[];
  insertUsers: string[];
}

export const EMPIRE_SETTINGS_STATS = {
  udrsCount: 126,
  settingsRowCount: 7032,
  formSettingsRowCount: 1326,
  formPermCount: 102,
  reportsWithColumns: 122,
};

export const EMPIRE_FIRM_CODES: readonly string[] = ["SVT", "SKT", "STT"];

export const EMPIRE_BANK_ACCOUNTS: readonly string[] = ["KAA ICICI", "KAA O.B.C.", "KAM ICICI", "KAM O.B.C."];

export const EMPIRE_REAL_USERS: readonly string[] = ["ARVIND", "DIPAK", "RAJIV", "RAVI SWAMI"];

export const EMPIRE_SERIES_CODES: readonly string[] = ["J1", "O1", "O20", "O5", "P1", "P10", "P11", "P14", "P19", "P2", "P25", "P3", "P4", "P5", "P7", "P8", "P9", "P91", "P92", "P93", "S1", "S10", "S11", "S13", "S2", "S3", "S51", "S7", "S8", "S92"];

export const EMPIRE_HSN_CODES: readonly string[] = ["5407", "5408"];

export const EMPIRE_UDRS_REPORTS: EmpireUdrsReport[] = [
  {
    "id": "udr-1",
    "form": "ACGROUP",
    "setting": "DHARA REPORT",
    "title": "Dhara report",
    "rawTitle": "DHARA REPORT",
    "reportForm": "RQSERIES",
    "section": "MASTERS & QUICK REPORTS",
    "recordSource": "ACGROUP",
    "subtype": "",
    "remark": "DHARA REPORT - SHRAWAN UNCLE",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "DHARA",
        "field": "PURDHARA",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "GRACE",
        "field": "CRDAYS",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INCENTIVE",
        "field": "BC",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-2",
    "form": "BANKSREPORT",
    "setting": "BANK PAYMENT REPORT",
    "title": "Bank payment report",
    "rawTitle": "BANKS PAYMENT REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "BANKSREPORT",
    "subtype": "",
    "remark": "MONEY PAID",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "KAA O.B.C.",
        "field": "KA_OBC",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "KAA ICICI",
        "field": "KA_ICICI",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "KAM O.B.C.",
        "field": "K_OBC",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "KAM ICICI",
        "field": "K_ICICI",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL",
        "field": "ACTAMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-3",
    "form": "BANKSREPORT",
    "setting": "BANK RECEIPT REPORT",
    "title": "Bank receipt report",
    "rawTitle": "BANKS RECEIPT REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "BANKSREPORT",
    "subtype": "",
    "remark": "MONEY RECEIVED IN BANKS",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "KAA O.B.C.",
        "field": "KA_OBC",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "KAA ICICI",
        "field": "KA_ICICI",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "KAM O.B.C.",
        "field": "K_OBC",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "KAM ICICI",
        "field": "K_ICICI",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL",
        "field": "ACTAMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-4",
    "form": "BOXSTOCK",
    "setting": "BOX STOCK",
    "title": "Box stock",
    "rawTitle": "BOX STOCK",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "BOXSTOCK",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "SERIES NAME",
        "field": "NAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PACKING",
        "field": "PACKING",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "OPEN STOCK",
        "field": "OPENQTY",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GR PCS",
        "field": "PURPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALE PCS",
        "field": "SALEPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PURCHASED",
        "field": "INPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "OUTWARD",
        "field": "OUTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PHYSICAL STK",
        "field": "STOCKBYSALE",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ORD IN HAND",
        "field": "ORDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ORD W/MANU",
        "field": "ORDMANUPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STK W/MANU",
        "field": "STOCKMANUPCS",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-5",
    "form": "GREYSTOCK",
    "setting": "GREY PLANNER",
    "title": "Grey planner",
    "rawTitle": "GREY PLANNER",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "GREYSTOCK",
    "subtype": "GREYREC",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "ORD PCS",
        "field": "ORDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL PCS",
        "field": "BAL_ORDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GODN STOCK",
        "field": "[GREYMTS] - [MILLMTS]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL AT MILL",
        "field": "[MILLMTS] - [RETMTS] - [CONSMTS]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL STOCK",
        "field": "(0 - [RETMTS] - [CONSMTS]) + [GREYMTS]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL-SODA",
        "field": "[BAL_ORDPCS]*100",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GRAND TOTAL",
        "field": "[GODOWNSTOCK]+[MILLMTS] - [RETMTS] - [CONSMTS]+[BAL_",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-6",
    "form": "GREYSTOCK",
    "setting": "TOTAL GREY STOCK",
    "title": "Total grey stock",
    "rawTitle": "TOTAL GREY STOCK",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "GREYSTOCK",
    "subtype": "GREYREC",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": []
  },
  {
    "id": "udr-7",
    "form": "HASTELIST",
    "setting": "SCREEN SERIES",
    "title": "Screen series",
    "rawTitle": "SCREEN SERIES",
    "reportForm": "RQSERIES",
    "section": "MASTERS & QUICK REPORTS",
    "recordSource": "HASTELIST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "SCREEN SERIES",
        "field": "screencomp",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATION",
        "field": "city1",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "transport",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ADATIYA",
        "field": "ADATIYANAME",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-8",
    "form": "MASTER",
    "setting": "TELEPHONE DIARY",
    "title": "Telephone diary",
    "rawTitle": "TELEPHONE DIARY",
    "reportForm": "RQSERIES",
    "section": "MASTERS & QUICK REPORTS",
    "recordSource": "MASTER",
    "subtype": "",
    "remark": "SHORT TELEPHONE DIARY - SHRAWAN UNCLE",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "BROKER:",
        "field": "adatiya",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-9",
    "form": "POUTSTANDING",
    "setting": "CREDITORS AGEING ANALYSIS",
    "title": "Creditors ageing analysis",
    "rawTitle": "CREDITORS AGEING ANALYSIS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "POUTSTANDING",
    "subtype": "",
    "remark": "REPORT WHICH SHOWS OUTSTANDING % AND AVG. DAYS AND INT. % ON OUT. ETC.",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "BALANCE",
        "field": "CURBAL",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "0-30 DAYS",
        "field": "SUMAMT30",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "31-60 DAYS",
        "field": "SUMAMT60",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "61-90 DAYS",
        "field": "SUMAMT90",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "91-180 DAYS",
        "field": "SUMAMT120",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": ">180 DAYS",
        "field": "SUMAMTABOVE",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-10",
    "form": "POUTSTANDING",
    "setting": "CREDITORS AGEING MSME (above 45 DAYS)",
    "title": "Creditors ageing MSME (above 45 days)",
    "rawTitle": "CREDITORS AGEING ANALYSIS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "POUTSTANDING",
    "subtype": "",
    "remark": "REPORT WHICH SHOWS OUTSTANDING % AND AVG. DAYS AND INT. % ON OUT. ETC.",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "MSME NO",
        "field": "cust_ins_policy",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "PAN NO.",
        "field": "PNRNO",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "BALANCE",
        "field": "CURBAL",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "UPTO 45 DAYS",
        "field": "-[CURBAL]-[SUMABOVE45]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ABOVE 45 DAYS",
        "field": "[SUMABOVE45]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "46-180 DAYS",
        "field": "[SUMABOVE45]-[SUMAMT180]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-11",
    "form": "PRICELIST",
    "setting": "PRICE LIST",
    "title": "Price list",
    "rawTitle": "PRICE LIST",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "PRICELIST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "SCREEN NAME",
        "field": "QUALNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "SELL1",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "CUT",
        "field": "CUT",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-12",
    "form": "PRICELIST",
    "setting": "SCREEN LIST",
    "title": "Screen list",
    "rawTitle": "SCREEN LIST",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "RSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "CUT",
        "field": "CUT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "SELL1",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-13",
    "form": "RBILLSOUT",
    "setting": "OUTSTANDING BILLS WITH UNADJUSTED",
    "title": "Outstanding bills with unadjusted",
    "rawTitle": "OUTSTANDING BILLS",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "RBILLSOUT",
    "subtype": "OUTSTAND",
    "remark": "A LIST OF THE OUTSTANDING BILLS",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "TRAN TYPE",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DHARA",
        "field": "LESSADD3RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GROSS AMT",
        "field": "GROSSAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GOODS RET.",
        "field": "claims",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PAID AMT.",
        "field": "ACTREC_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DISC. AMT.",
        "field": "BILLDISC",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DAYS",
        "field": "DAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RUNNING BAL",
        "field": "PENDAMT",
        "agg": "RUNBAL",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-14",
    "form": "RBILLSOUT",
    "setting": "OUTSTANDING REPORT SLAB-WISE",
    "title": "Outstanding report slab-wise",
    "rawTitle": "OUTSTANDING REPORT SLAB-WISE",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "RBILLSOUT",
    "subtype": "OUTSTAND",
    "remark": "SLABS OF 0-15 DAYS , 16-30 DAYS , 31-60 DAYS ETC.",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "AMOUNT",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "0-15 DAYS",
        "field": "IIF([DAYS]<16,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "16-30 DAYS",
        "field": "IIF([DAYS]>15 AND [DAYS]<31,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "31-60 DAYS",
        "field": "IIF([DAYS]>30 AND [DAYS]<61,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "61-90 DAYS",
        "field": "IIF([DAYS]>60 AND [DAYS]<91,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "91-180 DAYS",
        "field": "IIF([DAYS]>90 AND [DAYS]<181,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": ">180 DAYS",
        "field": "IIF([DAYS]>180,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-15",
    "form": "RBILLSOUTINT",
    "setting": "OUTSTANDING BILLS WITH INT.",
    "title": "Outstanding bills with INT.",
    "rawTitle": "OUTSTANDING BILLS WITH INTEREST",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "RBILLSOUTINT",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PAID AMT.",
        "field": "ACTREC_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GRACE",
        "field": "SALEGRACE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DAYS",
        "field": "DAYS",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INT DAYS",
        "field": "INTDAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "INT AMT.",
        "field": "FINALINT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL W/INT.",
        "field": "PENDWINT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-16",
    "form": "RDLEDGER",
    "setting": "DETAILED LEDGERS",
    "title": "Detailed ledgers",
    "rawTitle": "MULTIPLE LEDGERS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "RDLEDGER",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": true,
    "columns": [
      {
        "caption": "DATE..",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHQ/BILL",
        "field": "INTDOC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "ACTVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REFERENCE A/C",
        "field": "REFNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DR. AMT.",
        "field": "DRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CR. AMT.",
        "field": "CRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BALANCE",
        "field": "DIFF",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REMARK",
        "field": "RMK",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-17",
    "form": "RDLEDGER2",
    "setting": "DEBIT/CREDIT ANALYSIS",
    "title": "Debit/credit analysis",
    "rawTitle": "DEBIT/CREDIT ANALYSIS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "RDLEDGER2",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE..",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "ACTVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REFERENCE A/C",
        "field": "REFNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DR. AMT.",
        "field": "DRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CR. AMT.",
        "field": "CRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BALANCE",
        "field": "DIFF",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REMARK",
        "field": "RMK",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-18",
    "form": "RDLEDGEROUT",
    "setting": "OUTSTANDING-LEDGER DIFF SUMMARY",
    "title": "Outstanding-ledger DIFF summary",
    "rawTitle": "OUTSTANDING-LEDGER DIFFERENCE",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "RDLEDGEROUT",
    "subtype": "",
    "remark": "OUTSTANDING-LEDGER DIFFERENCE",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "LEDGER BAL.",
        "field": "LEDGERBAL",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "OUTSTANDING BAL.",
        "field": "OUTBAL",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DIFFERENCE",
        "field": "DIFF",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PART BAL.",
        "field": "PARTBAL",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ACTUAL DIFF",
        "field": "[DIFF] - [PARTBAL]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-19",
    "form": "RDLEDGERREC",
    "setting": "RECEIVING REPORT",
    "title": "Receiving report",
    "rawTitle": "RECEIVING REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "RDLEDGERREC",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE..",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "ACTVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "ACNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "AMOUNT",
        "field": "CRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REMARK",
        "field": "RMK",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-20",
    "form": "RDLEDGERREC2",
    "setting": "RECEIVING -> COMMISSION BILLS",
    "title": "Receiving -> commission bills",
    "rawTitle": "RECEIVING -> COMMISSION BILLS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "RDLEDGERREC2",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE..",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "ACTVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "REFCODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC AMT",
        "field": "DRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PAID AMT.",
        "field": "CRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE OF PAID BILLS",
        "field": "OTHERAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "COMM %",
        "field": "COMMISSION",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "COMM AMT",
        "field": "COMMAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "COMM BILL VNO",
        "field": "BILL_VNO",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-21",
    "form": "RDLEDGERTDS",
    "setting": "E-TDS REPORT",
    "title": "E-TDS report",
    "rawTitle": "E-TDS REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "RDLEDGERTDS",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": true,
    "columns": [
      {
        "caption": "DED. CODE",
        "field": "DEDUCTEE_CODE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "PAN NO.",
        "field": "ACTPANNO",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "ACNAME2",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "CREDIT AMT.",
        "field": "TDSGROSS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL TDS AMT.",
        "field": "TDSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DEDUCTION DATE",
        "field": "DEDUCT_DATE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "TDS %",
        "field": "TDSRATE",
        "agg": "AVG",
        "dec": 3
      },
      {
        "caption": "TDS A/C",
        "field": "TDSAC",
        "agg": "MAX",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-22",
    "form": "SINTEREST",
    "setting": "INTEREST SUMMARY",
    "title": "Interest summary",
    "rawTitle": "INTEREST SUMMARY",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "SINTEREST",
    "subtype": "",
    "remark": "INTEREST SUMMARY",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "SALES",
        "field": "SALESAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CUR. BAL.",
        "field": "TOTALBAL",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "INTEREST",
        "field": "FINALINT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL WITH INT.",
        "field": "BALWINT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-23",
    "form": "SOUTSTANDING",
    "setting": "DEBTORS AGEING ANALYSIS",
    "title": "Debtors ageing analysis",
    "rawTitle": "DEBTORS AGEING ANALYSIS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "SOUTSTANDING",
    "subtype": "",
    "remark": "REPORT WHICH SHOWS OUTSTANDING % AND AVG. DAYS AND INT. % ON OUT. ETC.",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "SALES",
        "field": "SUMSALES",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BALANCE",
        "field": "CURBAL",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "0-30 DAYS",
        "field": "SUMAMT30",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "31-60 DAYS",
        "field": "SUMAMT60",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "61-90 DAYS",
        "field": "SUMAMT90",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "91-120 DAYS",
        "field": "SUMAMT120",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": ">120 DAYS",
        "field": "SUMAMTABOVE",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "OUT %",
        "field": "OUTPER",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "PAY 30 D",
        "field": "SUMREC30",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "LAST BILL DATE",
        "field": "LASTSALEDATE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "LAST PAY DATE",
        "field": "LASTRECDATE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "PMNT DAY",
        "field": "PAYMENTDAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "TOTAL GR",
        "field": "SUMGR",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GR %",
        "field": "GRPERONSALES",
        "agg": "AVG",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-24",
    "form": "SOUTSTANDING",
    "setting": "DEBTORS SHORT AGEING (90,180 DAYS)",
    "title": "Debtors short ageing (90,180 days)",
    "rawTitle": "DEBTORS AGEING",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "SOUTSTANDING",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "BALANCE",
        "field": "CURBAL",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "UPTO 90 DAYS",
        "field": "[SUMAMT30]+[SUMAMT60]+[SUMAMT90]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ABOVE 90 DAYS",
        "field": "[SUMAMT120] + [SUMAMTABOVE]-[SUMAMT180]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "UPTO 180 DAYS",
        "field": "[CURBAL]-[SUMAMT180]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ABOVE 180 DAYS",
        "field": "[SUMAMT180]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ABOVE 365 DAYS",
        "field": "SUMAMT365",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-25",
    "form": "STOCKREPORT",
    "setting": "FINISH STOCK (DYED)",
    "title": "Finish stock (dyed)",
    "rawTitle": "FINISH STOCK (DYED)",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "STOCKREPORT",
    "subtype": "",
    "remark": "",
    "securityLevel": 1,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "OP STOCK",
        "field": "IIF([TYPE]='00' AND [STOCKTYPE]='FINISH',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "MILL REC",
        "field": "IIF([TYPE]='J1' AND [STOCKTYPE]='FINISH',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PURCHASES",
        "field": "IIF([TYPE] LIKE 'P*' AND [STOCKTYPE]='FINISH' AND [I",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES MTS",
        "field": "IIF([TYPE] LIKE 'S*' ANDCKTYPE]='FINISH' AND [ISGR]=",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SENT WORK",
        "field": "IIF([TYPE]='O5',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SENT WORK DEKA",
        "field": "IIF([TYPE]='O17',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES G.R.",
        "field": "IIF([TYPE] LIKE 'P*' AND [ISGR]=-1,[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PUR G.R.",
        "field": "IIF([TYPE] LIKE 'S*' AND [ISGR]=-1,[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "STOCK MTS",
        "field": "ABS(IIF(([TYPE]='J1' OR [TYPE] LIKE 'P*' OR [TYPE]='",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC WORK DEKA",
        "field": "IIF([TYPE]='P19',[CQTY],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC WORK",
        "field": "IIF([TYPE]='P5',[CQTY],0)",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-26",
    "form": "STOCKREPORT",
    "setting": "STOCK REPORT (MILL REC BASIS)",
    "title": "Stock report (mill REC basis)",
    "rawTitle": "FINISH STOCK",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "STOCKREPORT",
    "subtype": "",
    "remark": "",
    "securityLevel": 1,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "OP STOCK",
        "field": "IIF([TYPE]='00',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "MILL REC",
        "field": "IIF([TYPE]='J1',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "FIN PUR",
        "field": "IIF([TYPE]='P2',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES",
        "field": "ABS(IIF([TYPE] LIKE 'S*' AND [ISGR]=0,[CQTY],0))",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES GR",
        "field": "ABS(IIF([TYPE] LIKE 'P*' AND [ISGR]=-1,[CQTY],0))",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PUR GR",
        "field": "ABS(IIF([TYPE] LIKE 'S*' AND [ISGR]=-1,[CQTY],0))",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SENT WORK",
        "field": "IIF([TYPE]='O5',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC WORK",
        "field": "IIF([TYPE]='P5',[CQTY],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "STOCK PCS",
        "field": "CQTY",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-27",
    "form": "tbilldet",
    "setting": "CASE OPENING DETAILS",
    "title": "Case opening details",
    "rawTitle": "CASE OPENING DETAILS",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDET",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "4",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "COMPANY",
        "field": "shortname",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SCREEN NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CUSTOMER",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MAIN SCREEN",
        "field": "MAINQUAL",
        "agg": "LAST",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PACKING",
        "field": "PACK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "actmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "HASTE",
        "field": "HASTE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "GROSS AMT.",
        "field": "AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "OPEN DATE",
        "field": "CASE_OPEN_DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "OPEN DAYS",
        "field": "CASE_OPEN_DAYS",
        "agg": "AVG",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-28",
    "form": "tbilldet",
    "setting": "DETAILED REGISTER",
    "title": "Detailed register",
    "rawTitle": "DETAILED REGISTER",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDET",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "CUSTOMER",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SCREEN NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MAIN SCREEN",
        "field": "ALTQUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PACKING",
        "field": "PACK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CUT",
        "field": "CUT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "MTS.",
        "field": "actmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "NET AMOUNT",
        "field": "FINALAMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-29",
    "form": "tbilldet",
    "setting": "DETAILED REPORT",
    "title": "Detailed report",
    "rawTitle": "DETAILED REPORT",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDET",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SCREEN NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "MTS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET MTS.",
        "field": "NETMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "BALE NO",
        "field": "DET_CASENO",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "COLOUR",
        "field": "PACK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GROSS AMT",
        "field": "actamt",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "FOLD LESS",
        "field": "100-[LESSFOLD]",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REMARK",
        "field": "RMK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CATEGORY",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-30",
    "form": "tbilldet",
    "setting": "DETAILED REPORT WITH SEC/LOST",
    "title": "Detailed report with sec/lost",
    "rawTitle": "DETAILED REPORT WITH SEC/LOST",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDET",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "BILL DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "shortname",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP CHAL",
        "field": "ORDBILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB TYPE",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "actmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PLAIN",
        "field": "SEC_PCS1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SEC",
        "field": "SEC_PCS2",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LOST",
        "field": "LOST_PCS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "FRESH",
        "field": "CHECKPCS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "GROSS AMT",
        "field": "AMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-31",
    "form": "TBILLDET_GST",
    "setting": "GSTR DETAILED REPORT FOR REFUND",
    "title": "GSTR detailed report for refund",
    "rawTitle": "GSTR DETAILED REPORT FOR REFUND",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLDET_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATE CODE",
        "field": "STATE_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "NETMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "HSN CODE",
        "field": "HSN_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "UNIT",
        "field": "UNIT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GROSS AMT",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-AMT,AMT)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ITEM AMT WITH TAX",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-[BILLAMT]*[BILL",
        "agg": "SUM",
        "dec": 3
      },
      {
        "caption": "TAX RATE",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-1,1)*[TAXABLE_V",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-1,1)*[IGST_AMT]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-1,1)*[CGST_AMT]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-1,1)*[SGST_AMT]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CESS AMT",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',-1,1)*[CESS_AMT]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-32",
    "form": "TBILLDET_GST",
    "setting": "GSTR INVOICES WITH ITEMS",
    "title": "GSTR invoices with items",
    "rawTitle": "GSTR INVOICES WITH ITEMS",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLDET_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATE CODE",
        "field": "STATE_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "NETMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "HSN CODE",
        "field": "HSN_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "UNIT",
        "field": "UNIT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GROSS AMT",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',AMT,-AMT)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ITEM AMT WITH TAX",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',[BILLAMT]*[BILLS",
        "agg": "SUM",
        "dec": 3
      },
      {
        "caption": "TAX RATE",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE OF REC",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',0,TAXABLE_VALUE)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE OF PAY",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',TAXABLE_VALUE,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST RECEIVABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',0,IGST_AMT)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',IGST_AMT,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST RECEIVABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR',0,CGST_AMT)",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-33",
    "form": "TBILLDET_GST",
    "setting": "GSTR PURCHASES RCM/UNREGD",
    "title": "GSTR purchases RCM/UNREGD",
    "rawTitle": "GSTR PURCHASES RCM/UNREGD",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLDET_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATE CODE",
        "field": "STATE_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "NETMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "HSN CODE",
        "field": "HSN_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "UNIT",
        "field": "UNIT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GROSS AMT",
        "field": "AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAX RATE",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE OF PUR",
        "field": "IIF([TYPE] LIKE 'P*' OR [TYPE]='V5',TAXABLE_VALUE,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'P*' OR [TYPE]='V5',TAXABLE_VALUE,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'P*' OR [TYPE]='V5',TAXABLE_VALUE,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'P*' OR [TYPE]='V5',TAXABLE_VALUE,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ITC TYPE (PURCHASE)",
        "field": "ITC_TYPE",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-34",
    "form": "TBILLDET_GST",
    "setting": "GSTR-1 HSN CODE SUMMARY",
    "title": "GSTR-1 HSN code summary",
    "rawTitle": "GSTR-1 HSN CODE SUMMARY",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLDET_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "HSN",
        "field": "HSN_CODE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Description",
        "field": "left([UQC],3) & '-' & [TAX_RATE]",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "UQC",
        "field": "UQC",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Total Quantity",
        "field": "iif([type] like 'S*',1,-1)*IIF([UNIT]='PCS' OR UNIT=",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Total Value",
        "field": "iif([type] like 'S*',1,-1)*[ROUNDOFF_AMT]*[BILLS_RAT",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "MAX",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "iif([type] like 'S*',1,-1)*[taxable_value]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Integrated Tax Amount",
        "field": "iif([type] like 'S*',1,-1)*[IGST_AMT]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Central Tax Amount",
        "field": "iif([type] like 'S*',1,-1)*[CGST_AMT]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "State/UT Tax Amount",
        "field": "iif([type] like 'S*',1,-1)*[SGST_AMT]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Cess Amount",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 7
      }
    ]
  },
  {
    "id": "udr-35",
    "form": "TBILLDET_GST",
    "setting": "GSTR-2 HSN CODE SUMMARY",
    "title": "GSTR-2 HSN code summary",
    "rawTitle": "GSTR-2 HSN CODE SUMMARY",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLDET_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "HSN",
        "field": "HSN_CODE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Description",
        "field": "left([uqc],3)",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "UQC",
        "field": "UQC",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Total Quantity",
        "field": "SP_MULT*IIF([UNIT]='PCS' OR UNIT='KG (FENT)',PCS,NET",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Total Value",
        "field": "SP_MULT*[ROUNDOFF_AMT]*[BILLS_RATIO]+SP_MULT*([taxab",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Taxable Value",
        "field": "SP_MULT*[taxable_value]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "TAX RATE",
        "field": "TAX_RATE",
        "agg": "MAX",
        "dec": 2
      },
      {
        "caption": "Integrated Tax Amount",
        "field": "SP_MULT*[IGST_AMT]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Central Tax Amount",
        "field": "SP_MULT*[CGST_AMT]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "State/UT Tax Amount",
        "field": "SP_MULT*[SGST_AMT]",
        "agg": "SUM",
        "dec": 7
      },
      {
        "caption": "Cess Amount",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 7
      }
    ]
  },
  {
    "id": "udr-36",
    "form": "tbilldetPEND",
    "setting": "CLEAR PENDENCY",
    "title": "Clear pendency",
    "rawTitle": "CLEAR PENDENCY",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDETPEND",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": []
  },
  {
    "id": "udr-37",
    "form": "TBILLDETPEND",
    "setting": "SALES ORDER REPORT",
    "title": "Sales order report",
    "rawTitle": "SALES ORDER REPORT",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDETPEND",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "CUSTOMER",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SR NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MAIN SCREEN",
        "field": "ALTQUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SCREEN NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PACKING",
        "field": "PACK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CUT",
        "field": "CUT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALE PCS",
        "field": "OTHERPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PEND PCS",
        "field": "[PCS] - [OTHERPCS]",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "NET AMT.",
        "field": "actamt",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "HASTE",
        "field": "HASTE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "DESTINATION",
        "field": "PLACE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "transport",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DAYS",
        "field": "DATEDIFF('D',[BDATE],DATEVALUE(NOW()))",
        "agg": "AVG",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-38",
    "form": "tbilldetPEND",
    "setting": "STATUS REPORT",
    "title": "Status report",
    "rawTitle": "STATUS REPORT",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDETPEND",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB TYPE",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "actmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BILL QTY",
        "field": "OTHERPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC MTS",
        "field": "OTHERMTS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "PEND PCS",
        "field": "[PCS] - [OTHERPCS]",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PEND MTS",
        "field": "PENDMTS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "FAB.RATE",
        "field": "SAREE_RATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "FAB AMT",
        "field": "[PENDMTS]*[SAREE_RATE]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SECONDS",
        "field": "ACTSECONDS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LOST",
        "field": "LOST",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-39",
    "form": "tbilldetPEND",
    "setting": "STATUS REPORT (OPENING CLOSING)",
    "title": "Status report (opening closing)",
    "rawTitle": "STATUS REPORT (OPENING CLOSING)",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDETPEND",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHAL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB TYPE",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "OPEN PCS",
        "field": "IIF([PAID]='N',[PENDPCS],0)+NZ([TODAYPCS],0)-(IIF([B",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ADD PCS",
        "field": "IIF([BDATE]=FORMS!RBILLDET!TODATE,ACTPCS,0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DESP PCS",
        "field": "TODAYPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PEND PCS",
        "field": "IIF([PAID]='N',[PENDPCS],0)",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-40",
    "form": "tbilldetPEND_TRACK",
    "setting": "STATUS REPORT (JOBCARD BASIS)",
    "title": "Status report (jobcard basis)",
    "rawTitle": "STATUS REPORT (JOBCARD BASIS)",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "tbilldetPEND_TRACK",
    "subtype": "JOBCARD",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHAL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB TYPE",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES PCS",
        "field": "actpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "actmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC MTS",
        "field": "OTHERMTS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "PEND MTS",
        "field": "PENDMTS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "REC PCS",
        "field": "OTHERPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PEND PCS",
        "field": "PENDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SECONDS",
        "field": "ACTSECONDS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LOST",
        "field": "LOST",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-41",
    "form": "tbilldetPENDORD",
    "setting": "ORDER BILLING REPORT",
    "title": "Order billing report",
    "rawTitle": "ORDER BILLING REPORT",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "tbilldetPENDORD",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ORD NO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CUSTOMER",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SCREEN NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MAIN SCREEN",
        "field": "ALTQUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "ACTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "R PCS",
        "field": "REFPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REF BILL",
        "field": "REFBILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PEND PCS",
        "field": "PENDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REF DT",
        "field": "REFDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATION",
        "field": "PLACE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "transport",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "rrno",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-42",
    "form": "tbilldetPENDREG",
    "setting": "DETAILED STATUS REPORT",
    "title": "Detailed status report",
    "rawTitle": "DETAILED STATUS REPORT",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TBILLDETPENDREG",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHAL NO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB TYPE",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CUSTOMER",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "ACTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "REC PCS",
        "field": "REFPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PEND PCS",
        "field": "PENDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC DATE",
        "field": "REFDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC VNO",
        "field": "REFVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GROSS AMT.",
        "field": "ACTAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SCREEN NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-43",
    "form": "tbilldetPENDREG_TRACK",
    "setting": "DETAILED STATUS (JOB CARD BASIS)",
    "title": "Detailed status (job card basis)",
    "rawTitle": "DETAILED STATUS (JOB CARD BASIS)",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "tbilldetPENDREG_TRACK",
    "subtype": "JOBCARD",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "V NO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB CARD",
        "field": "JOB_VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB PARTY",
        "field": "JOB_CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB DATE",
        "field": "JOB_DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "ACTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "REF STAGE",
        "field": "ACTREFSERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF PARTY",
        "field": "REFPARTY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF PCS",
        "field": "REFPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REF VNO",
        "field": "REFVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF CHAL",
        "field": "REFBILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF DATE",
        "field": "REFDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PEND PCS",
        "field": "PENDPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SEC+LOST",
        "field": "SECONDS",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-44",
    "form": "TBILLS",
    "setting": "BROKERAGE REPORT",
    "title": "Brokerage report",
    "rawTitle": "BROKERAGE REPORT",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 3,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "NET TAXABLE VALUE",
        "field": "ACTFINALAMT-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BROK AMT (ONLINE %)",
        "field": "((ACTFINALAMT-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],0",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BROK AMT (MASTER %)",
        "field": "((ACTFINALAMT-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],0",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-45",
    "form": "TBILLS",
    "setting": "COVERING LETTER",
    "title": "Covering letter",
    "rawTitle": "COVERING LETTER",
    "reportForm": "RDOC",
    "section": "DOCUMENTS & COVERING LETTERS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "COVERING LETTER FOR ADHAT",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "VNO",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "DATED..",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "AMOUNT",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CASES",
        "field": "PARCELS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-46",
    "form": "TBILLS",
    "setting": "COVERING LETTER SUMMARY",
    "title": "Covering letter summary",
    "rawTitle": "COVERING LETTER LISTING",
    "reportForm": "RDOC",
    "section": "DOCUMENTS & COVERING LETTERS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "LETTER NO.",
        "field": "LETTERNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE..",
        "field": "LETTERDATE",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATION",
        "field": "PLACE",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-47",
    "form": "TBILLS",
    "setting": "DIRECT COVERING LETTER",
    "title": "Direct covering letter",
    "rawTitle": "DIRECT COVERING LETTER",
    "reportForm": "RDOC",
    "section": "DOCUMENTS & COVERING LETTERS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "COVERING LETTER FOR DIRECT BILLING",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "SUPPLIER",
        "field": "SUPP",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SR. NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CHALLAN",
        "field": "CHALLAN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-48",
    "form": "TBILLS",
    "setting": "DISPUTE REPORT",
    "title": "Dispute report",
    "rawTitle": "DISPUTE REPORT",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DOC NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATED",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "NET BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PAID AMT.",
        "field": "ACTREC_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DISPUTE AMT.",
        "field": "DISPUTEAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DISPUTE",
        "field": "DISPUTE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REASON",
        "field": "DISPUTERMK",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-49",
    "form": "TBILLS",
    "setting": "FIFO BASED PENDING BILLS",
    "title": "FIFO based pending bills",
    "rawTitle": "FIFO BASED PENDING BILLS",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "MIN",
        "dec": 0
      },
      {
        "caption": "ADAT",
        "field": "ADAT",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "MUDAT",
        "field": "PAYDAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "GRACE",
        "field": "CRDAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "AVG DAYS",
        "field": "DAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "NET BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "INT DAYS",
        "field": "DAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "INTEREST",
        "field": "WEIGHT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "AMT WITH INT.",
        "field": "FREIGHT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-50",
    "form": "TBILLS",
    "setting": "GREY PURCHASE REGISTER",
    "title": "Grey purchase register",
    "rawTitle": "GREY PURCHASE REGISTER",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V. NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "ACTTOTMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "GROSS AMT",
        "field": "ACTGROSSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PAID AMT.",
        "field": "ACTREC_AMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DUE DAYS",
        "field": "DAYS",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-51",
    "form": "TBILLS",
    "setting": "MILL JOBWORK REGISTER",
    "title": "Mill jobwork register",
    "rawTitle": "MILL JOBWORK REGISTER",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "V. NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "ACTTOTMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GROSS AMT.",
        "field": "ACTGROSSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "[GROSSAMT]+NZ([LESSADD1AMT],0)+NZ([LESSADD2AMT],0)+N",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TDS RATE",
        "field": "TDSRATE",
        "agg": "",
        "dec": 3
      },
      {
        "caption": "TDS AMT",
        "field": "TDSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "INVOICE VALUE",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TDS HEAD",
        "field": "IIF([TDS_CODE]<>'',[TDS_CODE],TDSAC)",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PAN NO.",
        "field": "PNRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LEDGER TYPE",
        "field": "COMPANYTYPE",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-52",
    "form": "TBILLS",
    "setting": "MONTHLY SALES / PURCHASE ANALYSIS",
    "title": "Monthly sales / purchase analysis",
    "rawTitle": "MONTHLY SALES / PURCHASE ANALYSIS",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "GREY PUR MTS",
        "field": "IIF([TYPE]='P1',ABS([TOTMTS]),0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GREY PUR AMT",
        "field": "IIF([TYPE]='P1',[FINALAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "FIN (MILL) MTS",
        "field": "IIF([TYPE]='J1',ABS([TOTMTS]),0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "JOB CHARGES",
        "field": "IIF([TYPE]='J1',[FINALAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES MTS.",
        "field": "IIF([TYPE]='S1',ABS([TOTMTS]),0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES AMT.",
        "field": "IIF([TYPE]='S1',[FINALAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES GR MTS",
        "field": "IIF([TYPE]='P3',ABS([TOTMTS]),0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES GR AMT",
        "field": "IIF([TYPE]='P3',ABS([FINALAMT]),0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PUR GR MTS",
        "field": "IIF([TYPE]='S7',ABS([TOTMTS]),0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PUR GR AMT",
        "field": "IIF([TYPE]='S7',ABS([FINALAMT]),0)",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-53",
    "form": "TBILLS",
    "setting": "MSME REVERSAL + PREV YRS RECLAIM",
    "title": "MSME reversal + prev yrs reclaim",
    "rawTitle": "MSME REVERSAL REPORT",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "V NO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DAYS",
        "field": "IIF([PAID]='N',DAYS,NULL)",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Value",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GRACE DAYS",
        "field": "iif([gracedays]>0 and [gracedays]<45,[gracedays],45)",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PAY DATE",
        "field": "PAYDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PAY DAYS",
        "field": "IIF([PAID]='Y',DATEDIFF('D',[DATE],PAYDATE),NULL)",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MSME No",
        "field": "MSME_NO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MSME Type",
        "field": "MSME_TYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Reversal O/S",
        "field": "iif([PAID]='N' AND abs(VNO)>100000 and abs(vno)<2000",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "Reversal and Claim in Cur",
        "field": "iif([PAID]='y' AND abs(VNO)>100000 and abs(vno)<2000",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "Reclaim Expense Old Yrs",
        "field": "iif([PAID]='y' AND abs(vno)>200000 and datediff('d',",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-54",
    "form": "TBILLS",
    "setting": "OUTSTANDING BILLS",
    "title": "Outstanding bills",
    "rawTitle": "OUTSTANDING REPORT BILL-WISE",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "V. NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "HASTE",
        "field": "HASTE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DAYS",
        "field": "DAYS",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "NET BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PAID AMT.",
        "field": "ACTREC_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GOODS RET.",
        "field": "claims",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PEND. AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ABOVE 60 DAYS",
        "field": "IIF([DAYS]>60,[PENDAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-55",
    "form": "TBILLS",
    "setting": "REGISTER PRINTING",
    "title": "Register printing",
    "rawTitle": "REGISTER PRINTING",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V.NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DISC",
        "field": "LESSADD3RATE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ORDER NO",
        "field": "ORDERNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "ACTTOTMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GROSS ITEM AMT",
        "field": "ACTGROSSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LEDGER AMT",
        "field": "LEDGERAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "INVOICE VALUE",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARCELS",
        "field": "parcels",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([ACTADD_VATAMT]=0,[ACTVATAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([ACTADD_VATAMT]<>0,[ACTVATAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "[ACTADD_VATAMT]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-56",
    "form": "TBILLS",
    "setting": "SALES REGISTER",
    "title": "Sales register",
    "rawTitle": "SALES REGISTER",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "HASTE",
        "field": "HASTE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ORDER NO.",
        "field": "ORDERNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REMARK",
        "field": "RMK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GROSS AMT.",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "FINAL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PARCELS",
        "field": "parcels",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "ACTTOTMTS",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-57",
    "form": "TBILLS",
    "setting": "TCS REGISTER",
    "title": "TCS register",
    "rawTitle": "TCS REGISTER",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "V. NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PAN NO.",
        "field": "PNRNO",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "INVOICE VALUE",
        "field": "IIF(RIGHT([SERIES],5)='(TCS)',TOTPCS,ACTBILLAMT)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TCS RATE",
        "field": "IIF(RIGHT([SERIES],5)='(TCS)',TOTMTS,-TDSRATE)",
        "agg": "AVG",
        "dec": 3
      },
      {
        "caption": "TCS AMT",
        "field": "IIF(RIGHT([SERIES],5)='(TCS)',GROSSAMT,-TDSAMT)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LEDGER TYPE",
        "field": "COMPANYTYPE",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-58",
    "form": "TBILLS",
    "setting": "TRANSPORT REGISTER",
    "title": "Transport register",
    "rawTitle": "TRANSPORT REGISTER",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHALLAN",
        "field": "CHALLAN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESTINATION",
        "field": "PLACE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET BILL AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "WEIGHT",
        "field": "WEIGHT",
        "agg": "SUM",
        "dec": 3
      },
      {
        "caption": "FREIGHT",
        "field": "FREIGHT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PARCELS",
        "field": "parcels",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-59",
    "form": "TBILLS_GST",
    "setting": "GSTR 3B REGISTER",
    "title": "GSTR 3B register",
    "rawTitle": "GSTR 3B REGISTER",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CESS AMT",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BILL AMOUNT",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LEDGER AMT (WITH ROUNDOFF)",
        "field": "IIF([DOC_TYPE]='OS' OR DOC_TYPE='DN' OR DOC_TYPE='ZP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REF INV NO",
        "field": "GP_NO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF INV DT",
        "field": "GP_DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SALE/PURCH A/C",
        "field": "PURHEAD",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-60",
    "form": "TBILLS_GST",
    "setting": "GSTR INVOICES REGISTER",
    "title": "GSTR invoices register",
    "rawTitle": "GSTR INVOICES REGISTER",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL AMOUNT",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATE CODE",
        "field": "STATE_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TAXABLE VALUE OF REC",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',0",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE OF PAY",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',T",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST %",
        "field": "IGST_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "IGST RECEIVABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',0",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',I",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST %",
        "field": "CGST_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "CGST RECEIVABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',0",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',C",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST %",
        "field": "SGST_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "SGST RECEIVABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',0",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST PAYABLE",
        "field": "IIF([TYPE] LIKE 'S*' OR [TYPE]='OR' OR [TYPE]='OA',S",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LEDGER AMT (WITH ROUNDOFF)",
        "field": "[ACTBILLAMT]+IIF(PUR_TYPE2 LIKE '*NO*TAX*' AND DOC_T",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALE/PURCH A/C",
        "field": "PURHEAD",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-61",
    "form": "TBILLS_GST",
    "setting": "GSTR PURCHASE REGISTER (SHORT)",
    "title": "GSTR purchase register (short)",
    "rawTitle": "GSTR PURCHASE REGISTER (SHORT)",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LEDGER AMT (WITH ROUNDOFF)",
        "field": "[ACTBILLAMT]+IIF(PUR_TYPE2 LIKE '*NO*TAX*' AND DOC_T",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ITC-NOT-AVAIL (NO TAX CREDIT)",
        "field": "-1*IIF(PUR_TYPE2 LIKE '*NO*TAX*' AND DOC_TYPE LIKE '",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "IIF([TYPE] LIKE 'P*' or [TYPE]='J1' OR [type]='OR',1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [TYPE]='J1' OR [type]='OR',1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [TYPE]='J1' OR [type]='OR',1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [TYPE]='J1' OR [type]='OR',1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CESS AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [TYPE]='J1' OR [type]='OR',1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BILL AMOUNT",
        "field": "IIF([TYPE] LIKE 'P*' or [TYPE]='J1' OR [type]='OR',1",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PURCHASE A/C",
        "field": "PURHEAD",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ITC TYPE",
        "field": "ITC_TYPE_PUR",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PAY DATE",
        "field": "ACTPAYDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PAY/PEND DAYS",
        "field": "IIF([ACTPAYDATE]>0,DATEDIFF('D',[DATE],ACTPAYDATE),D",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-62",
    "form": "TBILLS_GST",
    "setting": "GSTR SALES REGISTER (SHORT)",
    "title": "GSTR sales register (short)",
    "rawTitle": "GSTR SALES REGISTER (SHORT)",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LEDGER AMT (WITH ROUNDOFF)",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*([BILLAMT]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*TAXABLE_VA",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CESS AMT",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*CESS_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BILL AMOUNT",
        "field": "IIF([TYPE] LIKE 'S*' or [type]='OR',1,-1)*billamt",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REF INV NO",
        "field": "GP_NO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF INV DT",
        "field": "GP_DATE",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-63",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 AT",
    "title": "GSTR-1 at",
    "rawTitle": "GSTR-1 AT",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "INVOICE NUMBER",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Place Of Supply",
        "field": "[PLACE OF SUPPLY]",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Applicable % of Tax Rate",
        "field": "IIF([CNO]=[CNO],NULL,NULL)",
        "agg": "MAX",
        "dec": 2
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "MAX",
        "dec": 2
      },
      {
        "caption": "Gross Advance Received",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Amount",
        "field": "IIF([CNO]=[CNO],0,0)",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-64",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 B2B",
    "title": "GSTR-1 B2B",
    "rawTitle": "GSTR-1 B2B",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN/UIN of Recipient",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Receiver Name",
        "field": "customer",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Number",
        "field": "BILL",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "Invoice date",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Value",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Place Of Supply",
        "field": "[PLACE OF SUPPLY]",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Reverse Charge",
        "field": "IIF([CNO]=[CNO],'N','N')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Applicable % of Tax Rate",
        "field": "IIF([CNO]=[CNO],NULL,NULL)",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Invoice Type",
        "field": "IIF(GLOBAL_IS_V19()=TRUE AND [CNO]=[CNO],'Regular B2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "E-Commerce GSTIN",
        "field": "IIF([CNO]=[CNO],NULL,NULL)",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Amount",
        "field": "CESS_AMT",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-65",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 B2CL",
    "title": "GSTR-1 B2CL",
    "rawTitle": "GSTR-1 B2CL",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "Invoice Number",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice date",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Value",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Place Of Supply",
        "field": "[PLACE OF SUPPLY]",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Applicable % of Tax Rate",
        "field": "IIF([CNO]=[CNO],NULL,NULL)",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Amount",
        "field": "CESS_AMT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "E-Commerce GSTIN",
        "field": "IIF([ITC_TYPE]='ECOMMERCE',[GSTIN],NULL)",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-66",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 B2CS",
    "title": "GSTR-1 B2CS",
    "rawTitle": "GSTR-1 B2CS",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "INVOICE NUMBER",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Type",
        "field": "IIF([ITC_TYPE]='ECOMMERCE','E','OE')",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Place Of Supply",
        "field": "[PLACE OF SUPPLY]",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Applicable % of Tax Rate",
        "field": "IIF([CNO]=[CNO],NULL,NULL)",
        "agg": "MAX",
        "dec": 2
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "MAX",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "IIF([TYPE] LIKE 'S*',1,-1)*TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Amount",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "E-Commerce GSTIN",
        "field": "IIF([ITC_TYPE]='ECOMMERCE',[GSTIN],NULL)",
        "agg": "MAX",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-67",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 CDNR",
    "title": "GSTR-1 CDNR",
    "rawTitle": "GSTR-1 CDNR",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN/UIN of Recipient",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Receiver Name",
        "field": "customer",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note Number",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note Date",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note Type",
        "field": "IIF([TYPE]='OF','R',IIF([TYPE] LIKE 'P*','C','D'))",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Place Of Supply",
        "field": "[PLACE OF SUPPLY]",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Reverse Charge",
        "field": "IIF([CNO]=[CNO],'N',NULL)",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note Supply Type",
        "field": "IIF(GLOBAL_IS_V19()=TRUE AND [CNO]=[CNO],'Regular B2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note Value",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Applicable % of Tax Rate",
        "field": "IIF([CNO]=[CNO],NULL,NULL)",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Amount",
        "field": "CESS_AMT",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-68",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 EXEMP",
    "title": "GSTR-1 EXEMP",
    "rawTitle": "GSTR-1 EXEMP",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "INVOICE DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Nil Rated Supplies",
        "field": "IIF([PUR_TYPE2]='Nil-Rated',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Exempted",
        "field": "IIF([PUR_TYPE2]='Exempted',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Non-GST",
        "field": "IIF([PUR_TYPE2]='Non-GST',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-69",
    "form": "TBILLS_GST",
    "setting": "GSTR-1 OUTWARD DOCUMENTS SUMMARY",
    "title": "GSTR-1 outward documents summary",
    "rawTitle": "GSTR-1 OUTWARD DOCUMENTS SUMMARY",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": []
  },
  {
    "id": "udr-70",
    "form": "TBILLS_GST",
    "setting": "GSTR-2 B2B",
    "title": "GSTR-2 B2B",
    "rawTitle": "GSTR-2 B2B",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN of Supplier",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Number",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice date",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Value",
        "field": "BILLAMT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Place Of Supply",
        "field": "IIF([COMPANY_GSTIN] LIKE '24*','24-Gujarat','')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Reverse Charge",
        "field": "iif([CNO]=[CNO],'N','N')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Type",
        "field": "iif([CNO]=[CNO],'Regular','Regular')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Integrated Tax Paid",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Central Tax Paid",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "State/UT Tax Paid",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Paid",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Eligibility For ITC",
        "field": "ITC_TYPE_PUR2",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Availed ITC Integrated Tax",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC Central Tax",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC State/UT Tax",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC Cess",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-71",
    "form": "TBILLS_GST",
    "setting": "GSTR-2 B2BUR",
    "title": "GSTR-2 B2BUR",
    "rawTitle": "GSTR-2 B2BUR",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "Supplier Name",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Number",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice date",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice Value",
        "field": "BILLAMT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Place Of Supply",
        "field": "IIF([COMPANY_GSTIN] LIKE '24*','24-Gujarat','')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Supply Type",
        "field": "SUPPLY_TYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Integrated Tax Paid",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Central Tax Paid",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "State/UT Tax Paid",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Paid",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Eligibility For ITC",
        "field": "ITC_TYPE_PUR2",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Availed ITC Integrated Tax",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC Central Tax",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC State/UT Tax",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC Cess",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-72",
    "form": "TBILLS_GST",
    "setting": "GSTR-2 CDNR",
    "title": "GSTR-2 CDNR",
    "rawTitle": "GSTR-2 CDNR",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN of Supplier",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note/Refund Voucher Number",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note/Refund Voucher date",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice/Advance Payment Number",
        "field": "GP_NO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Invoice/Advance Payment date",
        "field": "GP_DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Pre GST",
        "field": "IIF([GP_DATE]>=CDATE(GLOBALGETCONFIG('GST_ENABLE_DAT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Document Type",
        "field": "IIF([TYPE]='OF','R',IIF([TYPE] LIKE 'P*','C','D'))",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Reason For Issuing document",
        "field": "IIF([TYPE]='OF','07-Others',IIF([SERIES] LIKE '*RETU",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Supply Type",
        "field": "SUPPLY_TYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Note/Refund Voucher Value",
        "field": "BILLAMT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Rate",
        "field": "TAX_RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Integrated Tax Paid",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Central Tax Paid",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "State/UT Tax Paid",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Cess Paid",
        "field": "CESS_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Eligibility For ITC",
        "field": "ITC_TYPE_PUR2",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Availed ITC Integrated Tax",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC Central Tax",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Availed ITC State/UT Tax",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-73",
    "form": "TBILLS_GST",
    "setting": "GSTR-2 COMPOSITION/EXEMP ETC",
    "title": "GSTR-2 composition/exemp etc",
    "rawTitle": "GSTR-2 COMPOSITION/EXEMP ETC",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "INVOICE DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Description",
        "field": "SUPPLY_TYPE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "Composition",
        "field": "IIF([PUR_TYPE2]='Composition scheme',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Nil Rated Supplies",
        "field": "IIF([PUR_TYPE2]='Nil-Rated',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Exempted",
        "field": "IIF([PUR_TYPE2]='Exempted',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "Non-GST",
        "field": "IIF([PUR_TYPE2]='Non-GST',ACTBILLAMT,0)",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-74",
    "form": "TBILLS_GST",
    "setting": "GSTR-2A RECONCILIATION REPORT",
    "title": "GSTR-2A reconciliation report",
    "rawTitle": "GSTR-2A RECONCILIATION REPORT",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "COMPANY",
        "field": "FIRM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "3B MONTH",
        "field": "MONTHNAME([MONTH_3B])",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RECON DATE",
        "field": "RECONDATE_2A",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE VALUE",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CGST AMT",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TRAN TYPE",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-75",
    "form": "TBILLS_GST_CN",
    "setting": "GSTR CREDIT NOTE NEXT YR (SHORT)",
    "title": "GSTR credit note next yr (short)",
    "rawTitle": "GSTR CREDIT NOTE NEXT YR (SHORT)",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST_CN",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LEDGER AMT (WITH ROUNDOFF)",
        "field": "[ACTBILLAMT]+IIF(PUR_TYPE2 LIKE '*NO*TAX*' AND DOC_T",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ITC-NOT-AVAIL (NO TAX CREDIT)",
        "field": "-1*IIF(PUR_TYPE2 LIKE '*NO*TAX*' AND DOC_TYPE LIKE '",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "IIF([TYPE] LIKE 'P*' or [type]='OR',1,-1)*TAXABLE_VA",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [type]='OR',1,-1)*IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [type]='OR',1,-1)*CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [type]='OR',1,-1)*SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CESS AMT",
        "field": "IIF([TYPE] LIKE 'P*' or [type]='OR',1,-1)*CESS_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BILL AMOUNT",
        "field": "IIF([TYPE] LIKE 'P*' or [type]='OR',1,-1)*billamt",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REF INV",
        "field": "GP_NO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF INV DT",
        "field": "GP_DATE",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-76",
    "form": "TBILLS_GST2A",
    "setting": "GSTR-1 RE-MATCHING REPORT",
    "title": "GSTR-1 re-matching report",
    "rawTitle": "GSTR-1 RE-MATCHING REPORT",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST2A",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "COMPANY",
        "field": "FIRM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL/NOTE NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATUS",
        "field": "PROBLEM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GSTR1->PARTY GSTIN",
        "field": "ITC_GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL/NOTE DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GSTR1->DATE",
        "field": "ITC_DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE VALUE",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GSTR1->INV VALUE",
        "field": "ITC_BILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CGST AMT",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GSTR1->CGST AMT",
        "field": "ITC_CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GSTR1->SGST AMT",
        "field": "ITC_SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GSTR1->IGST AMT",
        "field": "ITC_IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TRAN TYPE",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-77",
    "form": "TBILLS_GST2A",
    "setting": "GSTR-2A MATCHING REPORT",
    "title": "GSTR-2A matching report",
    "rawTitle": "GSTR-2A MATCHING REPORT",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TBILLS_GST2A",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "COMPANY",
        "field": "FIRM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATUS",
        "field": "PROBLEM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE VALUE",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "2A->INV VALUE",
        "field": "ITC_BILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CGST AMT",
        "field": "CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "2A->CGST AMT",
        "field": "ITC_CGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "2A->SGST AMT",
        "field": "ITC_SGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST AMT",
        "field": "IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "2A->IGST AMT",
        "field": "ITC_IGST_AMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TRAN TYPE",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-78",
    "form": "TBILLS_WORK",
    "setting": "REGISTER PRINTING (VAL ADD.)",
    "title": "Register printing (val add.)",
    "rawTitle": "REGISTER PRINTING (VAL ADD.)",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLS_WORK",
    "subtype": "REGISTER",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V.NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "RRNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ORDER NO",
        "field": "ORDERNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "ACTTOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS.",
        "field": "ACTTOTMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "FRESH PCS",
        "field": "TOTCHECKPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "FRESH MTS",
        "field": "TOTCHECKMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "NET MTS.",
        "field": "TOTMTS_LINES",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GROSS ITEM AMT",
        "field": "ACTGROSSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAXABLE VALUE",
        "field": "TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LEDGER AMT",
        "field": "LEDGERAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "INVOICE VALUE",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BROKER",
        "field": "BROKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "IGST AMT",
        "field": "IIF([ACTADD_VATAMT]=0,[ACTVATAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST AMT",
        "field": "IIF([ACTADD_VATAMT]<>0,[ACTVATAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST AMT",
        "field": "[ACTADD_VATAMT]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-79",
    "form": "tbillSPAY",
    "setting": "BILL WISE INTEREST REPORT",
    "title": "Bill wise interest report",
    "rawTitle": "BILL WISE INTEREST REPORT",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLSPAY",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL AMT.",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "TYPE",
        "field": "SORTTYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "NET AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PAY AMT.",
        "field": "ACTPAYAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CHQ DATE",
        "field": "CHQDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHQ DAYS",
        "field": "DATEDIFF('D',[DATE],[CHQDATE])",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "INT DAYS",
        "field": "(DATEDIFF('D',[DATE],[CHQDATE])) - IIF([TYPE]<>'XX',",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "INT AMT.",
        "field": "([BILLAMT]-[CLAIMS]) * [MULRATIO] * (1-[LESS DHARA]/",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DHARA",
        "field": "[LESS DHARA]",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "DISC.",
        "field": "([BILLDIS]/[BILLAMT])*100",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "LESS DISC",
        "field": "IIF([TYPE]<>'XX',([BILLAMT]-[CLAIMS])*[MULRATIO]*([L",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "NET INT.",
        "field": "(([BILLAMT]-[CLAIMS]) * [MULRATIO] * (1-[LESS DHARA]",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-80",
    "form": "tbillSPAY",
    "setting": "BROKERAGE REPORT ON PAYMENT",
    "title": "Brokerage report on payment",
    "rawTitle": "DISCOUNTS DEDUCTED FROM BILLS",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLSPAY",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TYPE",
        "field": "SORTTYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "INVOICE VALUE",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ADD/LESS IN PAY",
        "field": "[ACTFINALAMT]-ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PAY AMT.",
        "field": "ACTPAYAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GST AMT",
        "field": "-(-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET TAXABLE VALUE",
        "field": "([actFINALAMT]-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CHQ DATE",
        "field": "CHQDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "ACTPAYVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHQ DAYS",
        "field": "DATEDIFF('D',[DATE],[CHQDATE])",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "BNK DATE",
        "field": "ACTPAYDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BNK DAYS",
        "field": "ACTPAYDAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "PEND AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BROK AMT (MASTER%)",
        "field": "([actFINALAMT]-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BROK AMT (ONLINE%)",
        "field": "([actFINALAMT]-NZ([ACTVATAMT],0)-NZ([ACTADD_VATAMT],",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-81",
    "form": "tbillSPAY",
    "setting": "COMMISSION REPORT",
    "title": "Commission report",
    "rawTitle": "COMMISSION REPORT",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLSPAY",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL AMT.",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DISC",
        "field": "([BILLDIS]/[BILLAMT])*100",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "COMM %",
        "field": "COMMPER",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "COMM AMT.",
        "field": "COMMAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "COMM DATE",
        "field": "COMMDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "B.C.",
        "field": "DDCOMM",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "OTHERS",
        "field": "[BILLAMT]-[FINALAMT]-[DDCOMM]-[BILLDIS]",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PAY AMT.",
        "field": "ACTPAYAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CHQ DATE",
        "field": "CHQDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHQ DAYS",
        "field": "DATEDIFF('D',[DATE],[CHQDATE])",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "BNK DATE",
        "field": "ACTPAYDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BNK DAYS",
        "field": "ACTPAYDAYS",
        "agg": "AVG",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-82",
    "form": "tbillSPAY",
    "setting": "PAYMENT PERFORMANCE",
    "title": "Payment performance",
    "rawTitle": "DISCOUNTS DEDUCTED FROM BILLS",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLSPAY",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL AMT.",
        "field": "ACTBILLAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET AMT.",
        "field": "ACTFINALAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "G.R.",
        "field": "claims",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES / PUR.",
        "field": "type",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PAY AMT.",
        "field": "ACTPAYAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CHQ DATE",
        "field": "CHQDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "ACTPAYVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BNK DAYS",
        "field": "ACTPAYDAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "PEND AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-83",
    "form": "tbillSPAY",
    "setting": "PAYMENT+GR PERFORMANCE",
    "title": "Payment+gr performance",
    "rawTitle": "DISCOUNTS DEDUCTED FROM BILLS",
    "reportForm": "RBILLDAYS",
    "section": "OUTSTANDING & PAYMENT REPORTS",
    "recordSource": "TBILLSPAY",
    "subtype": "OUTSTAND",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LAST SALE DATE",
        "field": "IIF([TYPE] LIKE 'S*' AND [ISGR]=0,[DATE],NULL)",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "CUR YR SALE",
        "field": "GRZ_MILL(IIF([DATE]>=GLOBALGETCONFIG('STARTDATE') AN",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CUR YR GR",
        "field": "IIF([DATE]>=GLOBALGETCONFIG('STARTDATE') AND [TYPE] ",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GR %",
        "field": "(IIF([DATE]>=GLOBALGETCONFIG('STARTDATE') AND [TYPE]",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "BNK DAYS",
        "field": "[ACTPAYDAYS]*[ACTPAYAMT]/ACTSALES_AMT",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "PEND AMT.",
        "field": "PENDAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CHQ DAYS NEW",
        "field": "DATEDIFF('D',[DATE],[CHQDATE])*[ACTPAYAMT]/IIF([TYPE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "LAST PAY DATE",
        "field": "IIF(FASTYPE LIKE 'B*' OR FASTYPE LIKE 'C*',[ACTPAYDA",
        "agg": "MAX",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-84",
    "form": "tcosting",
    "setting": "MILL CHALLAN RECD. BILL PENDING",
    "title": "Mill challan recd. bill pending",
    "rawTitle": "MILL RECEIPT DETAILS",
    "reportForm": "RCOSTING",
    "section": "MILL RECEIPT & COSTING",
    "recordSource": "TCOSTING",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "V NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHAL NO.",
        "field": "gpno",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC. DATE",
        "field": "rdate",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES MTS.",
        "field": "wmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "LOT NO.",
        "field": "lot",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "rmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "JOB RATE",
        "field": "JOBRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SHORT MTS.",
        "field": "SMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SHORTAGE",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "QUALITY",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CH NO",
        "field": "despno",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-85",
    "form": "tcosting",
    "setting": "MILL RECEIPT DETAILS",
    "title": "Mill receipt details",
    "rawTitle": "MILL RECEIPT DETAILS",
    "reportForm": "RCOSTING",
    "section": "MILL RECEIPT & COSTING",
    "recordSource": "TCOSTING",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "LOT NO.",
        "field": "lot",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC SR",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "G.P. NO.",
        "field": "gpno",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC. DATE",
        "field": "rdate",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES MTS.",
        "field": "wmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "FOLD MTS",
        "field": "FOLD_RMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC PCS",
        "field": "rpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "rmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "JOB RATE",
        "field": "JOBRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SHORT MTS.",
        "field": "SMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SHORTAGE",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "QUALITY",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP. NO.",
        "field": "despno",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "JOB AMT.",
        "field": "JOBAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "GREY RATE",
        "field": "GREYRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "COST PER MTR",
        "field": "COST_MTS",
        "agg": "AVG",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-86",
    "form": "tcosting",
    "setting": "MILL RECEIPT REGISTER",
    "title": "Mill receipt register",
    "rawTitle": "MILL RECEIPT REGISTER",
    "reportForm": "RCOSTING",
    "section": "MILL RECEIPT & COSTING",
    "recordSource": "TCOSTING",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC SR",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "G.P. NO.",
        "field": "gpno",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC. DATE",
        "field": "rdate",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO.",
        "field": "lot",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GREY MTS",
        "field": "wmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC PCS",
        "field": "rpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "rmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "JOB RATE",
        "field": "JOBRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SHORT MTS.",
        "field": "SMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SHORTAGE",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "GREY AMT.",
        "field": "GREYAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "NET AMT.",
        "field": "FINALAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DAYS",
        "field": "DAYS",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TOT. AMT.",
        "field": "TOTAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "TDS AMT.",
        "field": "TDSAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "NET COST",
        "field": "netcost",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SELL COST",
        "field": "FINALCOST",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-87",
    "form": "TCOSTING",
    "setting": "UNCUT STOCK",
    "title": "Uncut stock",
    "rawTitle": "UNCUT STOCK",
    "reportForm": "RCOSTING",
    "section": "MILL RECEIPT & COSTING",
    "recordSource": "TUNCUTSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "LOT NO.",
        "field": "lot",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES MTS.",
        "field": "wmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC. DATE",
        "field": "rdate",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC PCS",
        "field": "ACTrpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "ACTrmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CUT MTS.",
        "field": "CUTFINMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "UNCUT STOCK",
        "field": "[ACTRMTS] - [CUTFINMTS]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "JOB RATE",
        "field": "JOBRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SHORT%",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "QUALITY",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-88",
    "form": "tcostingTAKA",
    "setting": "MILL RECEIPT TAKA WISE",
    "title": "Mill receipt taka wise",
    "rawTitle": "MILL RECEIPT TAKA WISE",
    "reportForm": "RCOSTING",
    "section": "MILL RECEIPT & COSTING",
    "recordSource": "tcostingTAKA",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "G.P. NO.",
        "field": "gpno",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO.",
        "field": "lot",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC. DATE",
        "field": "rdate",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES PCS",
        "field": "wpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DES MTS.",
        "field": "wmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC PCS",
        "field": "rpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "rmts",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAKA MTS",
        "field": "CHALWMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAKA REC",
        "field": "CHALRMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TAKA SHORT",
        "field": "CHALSHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "EXPECT %",
        "field": "IIF([TP_MTS]>0,100-(([CHALRMTS]/([CHALWMTS]-[TP_MTS]",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "TP MTS.",
        "field": "TP_MTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "JOB RATE",
        "field": "JOBRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SHORTAGE",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "QUALITY",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CH NO",
        "field": "despno",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-89",
    "form": "TCUTDET",
    "setting": "CUTTING REPORT",
    "title": "Cutting report",
    "rawTitle": "CUTTING REPORT",
    "reportForm": "RCOSTING",
    "section": "MILL RECEIPT & COSTING",
    "recordSource": "TCUTDET",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "MAIN SCREEN",
        "field": "mainqual",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "NZ([GRP],[WEAVER])",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "GREYQUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SHORT %",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "OC",
        "field": "OUTCUT1",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "FENT+OC",
        "field": "LOSSMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "OC %",
        "field": "(([LOSSMTS]-[FENT])/[RMTS])*100",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "FNT %",
        "field": "([FENT]/[RMTS])*100",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "ACT CUT",
        "field": "ACTUAL_CUT",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SAREES",
        "field": "cpcs",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SECND",
        "field": "SECONDS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "LOT",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SEC %",
        "field": "([SECONDS]/[CPCS])*100",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "FRESH",
        "field": "fresh",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "COST",
        "field": "ACTCOST",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "DESIGN",
        "field": "SAREEDES",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-90",
    "form": "tdesbilldet",
    "setting": "DESIGN WISE DETAILED REPORT",
    "title": "Design wise detailed report",
    "rawTitle": "DESIGN WISE DETAILED REPORT",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TDESBILLDET",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "CUSTOMER",
        "field": "CUST",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "COMPANY",
        "field": "shortname",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESTINATION",
        "field": "PLACE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MAIN SCREEN",
        "field": "ALTQUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY SCREEN",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESG NO",
        "field": "DESIGNNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "ACTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "NET AMT.",
        "field": "[ACTPCS]*[RATE]",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "TRANSPORT",
        "field": "transport",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "L/R NO.",
        "field": "rrno",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-91",
    "form": "TDESIGNSTOCK",
    "setting": "DESIGN WISE STOCK",
    "title": "Design wise stock",
    "rawTitle": "DESIGN WISE STOCK",
    "reportForm": "RBILLDET",
    "section": "SALES, DISPATCH & INVENTORY",
    "recordSource": "TDESIGNSTOCK",
    "subtype": "INVENTORY",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "IN DATE",
        "field": "BDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESIGN",
        "field": "DESIGNNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "COUNT",
        "field": "NOOFDESIGNS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ITEM NAME",
        "field": "QUALITY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "OP STOCK",
        "field": "OPPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ORD PCS",
        "field": "OUTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCK PCS.",
        "field": "STOCKPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "[STOCKPCS]*[CUT]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CLOSED",
        "field": "PAID",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "SELL1",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "VALUE",
        "field": "[STOCKPCS]*[SELL1]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CATEGORY",
        "field": "CATEGORY",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SHADE",
        "field": "SHADE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "NEG DATE",
        "field": "NEGDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DAYS",
        "field": "DAYS",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "TURN AROUND",
        "field": "TADAYS",
        "agg": "AVG",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-92",
    "form": "TEMP_CLOS_OPEN",
    "setting": "CUR CLOSING-NEW YEAR OPENING DIFF",
    "title": "Cur closing-new year opening DIFF",
    "rawTitle": "CURRENT CLOSING-NEW YEAR OPENING DIFF",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TEMP_CLOS_OPEN",
    "subtype": "",
    "remark": "CURRENT CLOSING-NEW YEAR OPENING DIFF",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "CUR YEAR BALANCE",
        "field": "OLD_BALANCE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "NEW YEAR OP BAL",
        "field": "NEW_BALANCE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DIFFERENCE",
        "field": "[OLD_BALANCE]-[NEW_BALANCE]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-93",
    "form": "TEMP_ITC04_DESP",
    "setting": "ITC04 MFG TO JW (MILL/WORK DESP)",
    "title": "ITC04 MFG to JW (mill/work desp)",
    "rawTitle": "ITC04 MFG TO JW (MILL/WORK DESP)",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TEMP_ITC04_DESP",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN Of Jobworker",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "State",
        "field": "state",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Job Worker type",
        "field": "iif([cno]=[cno],'Non SEZ','')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Challan Number",
        "field": "actdespno",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "Challan date",
        "field": "FORMAT([DATE],'DD-MM-YYYY')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Types of Goods",
        "field": "type_of_goods",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Description of Goods",
        "field": "desc_of_goods",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "UQC",
        "field": "uqc",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Quantity",
        "field": "qty",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Taxable Value",
        "field": "tAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST Rate",
        "field": "igst_rate",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "CGST Rate",
        "field": "cgst_rate",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "SGST Rate",
        "field": "sgst_rate",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Cess",
        "field": "iif([CNO]=[CNO],0,0)",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Action",
        "field": "iif([cno]=[cno],'ADD','')",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-94",
    "form": "TEMP_ITC04_REC",
    "setting": "ITC04 JW TO MFG (MILL/WORK REC)",
    "title": "ITC04 JW to MFG (mill/work rec)",
    "rawTitle": "ITC04 JW TO MFG (MILL/WORK REC)",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TEMP_ITC04_REC",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "GSTIN Of Jobworker",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "State",
        "field": "state",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Issue Challan Number",
        "field": "actdespno",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "Issue Challan date",
        "field": "FORMAT([DDATE],'DD-MM-YYYY')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Rec Challan no.",
        "field": "bill",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Rec Challan Date",
        "field": "FORMAT([ITC04_REC_DATE],'DD-MM-YYYY')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Nature of Jobwork",
        "field": "iif([cno]=[cno],'Jobwork','Jobwork')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Description of Goods",
        "field": "desc_of_goods",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "UQC",
        "field": "uqc",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Quantity",
        "field": "qty",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Wastes/Losses UQC",
        "field": "UQC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "Wastes/Losses Qty",
        "field": "loss_qty",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "Action",
        "field": "iif([cno]=[cno],'ADD','')",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-95",
    "form": "TEMP_TBILLS_EWB",
    "setting": "EWAYBILL REGISTER",
    "title": "Ewaybill register",
    "rawTitle": "EWAYBILL REGISTER",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TEMP_TBILLS_EWB",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "SUB SUPPLY TYPE",
        "field": "EWB_SUB_SUPPLYTYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DOC TYPE",
        "field": "EWB_DOCTYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DOC/BILL NO",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DOC DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO TRADE NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO ADDRESS1",
        "field": "ADDRESS1",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO ADDRESS2",
        "field": "ADDRESS2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO CITY",
        "field": "CITY1",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO PINCODE",
        "field": "PINNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TO STATECODE",
        "field": "STATE_CODE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "TOTAL(TAXABLE) VALUE",
        "field": "EWB_TOTALVALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CGST VALUE",
        "field": "EWB_CGSTVALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST VALUE",
        "field": "EWB_SGSTVALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST VALUE",
        "field": "EWB_IGSTVALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CESS VALUE",
        "field": "EWB_ZERO",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TRANSPORT MODE",
        "field": "TRANSPORT_MODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DISTANCE",
        "field": "EWB_DISTANCE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRANSPORT NAME",
        "field": "TRANSPORT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "TRANSPORT ID",
        "field": "TRANSPORTID_EWB",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-96",
    "form": "TEMPBILL",
    "setting": "BRIEF WORK REPORT",
    "title": "Brief work report",
    "rawTitle": "BRIEF WORK REPORT",
    "reportForm": "RWORK",
    "section": "AUDIT & USER WORK",
    "recordSource": "TEMPBILL",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": []
  },
  {
    "id": "udr-97",
    "form": "TFINALACOLD",
    "setting": "FINAL ACCOUNTS",
    "title": "Final accounts",
    "rawTitle": "FINAL ACCOUNTS",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TFINALACOLD",
    "subtype": "",
    "remark": "FINAL ACCOUNTS",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "SALE/INCOME",
        "field": "INCOME",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PURCHASE/EXPENSE",
        "field": "EXPENSE",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-98",
    "form": "TFINISHSTOCK",
    "setting": "DESIGN WISE FINISH STOCK",
    "title": "Design wise finish stock",
    "rawTitle": "FINISH STOCK",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "TFINISHSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "MILL",
        "field": "MILL",
        "agg": "FIRST",
        "dec": 0
      },
      {
        "caption": "OP STOCK",
        "field": "IIF([TYPE]='00',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MILL REC",
        "field": "IIF([TYPE]='J1',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "FIN PUR",
        "field": "IIF([TYPE]='P2',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES PCS",
        "field": "ABS(IIF([TYPE] LIKE 'S*' AND [ISGR]=0,[CPCS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES GR",
        "field": "ABS(IIF([TYPE] LIKE 'P*' AND [ISGR]=-1,[CPCS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PUR GR",
        "field": "ABS(IIF([TYPE] LIKE 'S*' AND [ISGR]=-1,[CPCS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCK PCS",
        "field": "OPSTOCKF",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "costing",
        "field": "costing",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STOCKVALUE",
        "field": "STOCKVALUE",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SECONDS",
        "field": "SECONDS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MAIN SCREEN",
        "field": "MAINQUAL",
        "agg": "FIRST",
        "dec": 0
      },
      {
        "caption": "IN DATE",
        "field": "INDATE",
        "agg": "MAX",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-99",
    "form": "TFINISHSTOCK",
    "setting": "DESIGN WISE FINISH STOCK (ORD)",
    "title": "Design wise finish stock (ord)",
    "rawTitle": "FINISH STOCK",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "TFINISHSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 1,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "MAIN SCREEN",
        "field": "MAINQUAL",
        "agg": "FIRST",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILL",
        "agg": "FIRST",
        "dec": 0
      },
      {
        "caption": "OP STOCK",
        "field": "IIF([TYPE]='00',[OPSTOCKF],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MILL REC",
        "field": "IIF([TYPE]='J1' AND [IS_APPROX]=0,[OPSTOCKF],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "APPROX MILL",
        "field": "IIF([TYPE]='J1' AND [IS_APPROX]=-1,[OPSTOCKF],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ORD PCS",
        "field": "IIF([PENDPCS]=0 AND [PENDMTS]=0,0,ABS(IIF([TYPE]='O1",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALE PCS",
        "field": "ABS(IIF([TYPE] LIKE 'S*' AND ISGR=0,[OPSTOCKF],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "screen",
        "field": "screen",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SENT WORK",
        "field": "ABS(IIF([TYPE]='O5' ,[OPSTOCKF],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC WORK",
        "field": "ABS(IIF([TYPE]='P5' ,[OPSTOCKF],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "ORD STOCK",
        "field": "((IIF([TYPE]='00',[OPSTOCKF],0))+(IIF([TYPE]='J1',[O",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCK",
        "field": "(IIF([TYPE]='00',[OPSTOCKF],0))+(IIF([TYPE]='J1',[OP",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "IN DATE",
        "field": "INDATE",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "SALE DAYS",
        "field": "IIF([TYPE]='S1',DATEDIFF('D',[INDATE],[RDATE]),NULL)",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "STK DAYS",
        "field": "DATEDIFF('D',[RDATE],FORMS!RSTOCK!TODATE)",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "SALES D",
        "field": "IIF([TYPE]='S1' AND DATEDIFF('D',RDATE,cdate(FORMS!R",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "INCOMING D",
        "field": "IIF(([TYPE]='o1' or [type]='j1') AND DATEDIFF('D',RD",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-100",
    "form": "TFINISHSTOCK",
    "setting": "FINISH STOCK",
    "title": "Finish stock",
    "rawTitle": "FINISH STOCK",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "TFINISHSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": true,
    "columns": [
      {
        "caption": "OP STOCK",
        "field": "IIF([TYPE]='00',[CPCS],0)+[cpcs_00]",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES PCS",
        "field": "ABS(IIF([TYPE] LIKE 'S*' AND [ISGR]=0,[CPCS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES GR",
        "field": "ABS(IIF([TYPE] LIKE 'P*' AND [ISGR]=-1,[CPCS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CHK REC",
        "field": "IIF([TYPE]='P16',[CPCS2],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCK PCS",
        "field": "IIF([TYPE]='00',[CPCS],0)+[cpcs_00]+ABS(IIF([TYPE] L",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-101",
    "form": "TFINISHSTOCK",
    "setting": "FINISH WORK",
    "title": "Finish work",
    "rawTitle": "FINISH STOCK",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "TFINISHSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": true,
    "columns": [
      {
        "caption": "OPP STOCK",
        "field": "IIF([TYPE]='00',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MILLREC",
        "field": "IIF([TYPE]='J1',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "WORK R CHARAK",
        "field": "IIF([TYPE]='P16',[CPCS],0)-[SECONDS]",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES PCS",
        "field": "IIF([TYPE]='S1',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES GR",
        "field": "IIF([TYPE]='P3',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCKVALUE",
        "field": "STOCKVALUE",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "PLN/SEC",
        "field": "SECONDS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCK PCS",
        "field": "IIF([TYPE]='00',[CPCS],0)+IIF([TYPE]='P16',[CPCS],0)",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-102",
    "form": "TFINISHSTOCK",
    "setting": "SECONDS STOCK",
    "title": "Seconds stock",
    "rawTitle": "FINISH STOCK",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "TFINISHSTOCK",
    "subtype": "",
    "remark": "",
    "securityLevel": 1,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "MAIN SCREEN",
        "field": "MAINQUAL",
        "agg": "FIRST",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILL",
        "agg": "FIRST",
        "dec": 0
      },
      {
        "caption": "OP STOCK",
        "field": "IIF([TYPE]='00',[SECONDS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MILL REC",
        "field": "IIF([TYPE]='J1',[SECONDS],0)",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES PCS",
        "field": "ABS(IIF([TYPE]='O1' AND [ISGR]=0,[SECONDS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SALES GR",
        "field": "ABS(IIF([TYPE] LIKE 'P*' AND [ISGR]=-1,[SECONDS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "SENT WORK",
        "field": "ABS(IIF([TYPE]='O5' ,[SECONDS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC WORK",
        "field": "ABS(IIF([TYPE]='P5' ,[SECONDS],0))",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "STOCK PCS",
        "field": "SECONDS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "IN DATE",
        "field": "INDATE",
        "agg": "MAX",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-103",
    "form": "TGREYMILL",
    "setting": "GREY PURCHASE-MILL DESPATCH",
    "title": "Grey purchase-mill despatch",
    "rawTitle": "GREY PURCHASE-MILL DESPATCH",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TGREYMILL",
    "subtype": "GREYREC",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "PUR SR.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "WCHAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATED",
        "field": "WCHDAT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "WEAVERAC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PUR PCS",
        "field": "TOTPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "PUR MTS",
        "field": "TOTMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "MILL CHAL",
        "field": "TDESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL DATE",
        "field": "TDDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP PC",
        "field": "WPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DESP MTS",
        "field": "WMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "STOCK MTS.",
        "field": "PENDMTS",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-104",
    "form": "TGREYOTHER",
    "setting": "UNFINISHED GOODS RECEIPT",
    "title": "Unfinished goods receipt",
    "rawTitle": "UNFINISHED GOODS RECEIPT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TGREYOTHER",
    "subtype": "GREYREC",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "CHAL NO",
        "field": "ACTDESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "GP SR.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO.",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATED",
        "field": "WCHDAT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "WEAVERAC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILL_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PROCESS",
        "field": "PROCESSTYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC PCS",
        "field": "RPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC MTS.",
        "field": "RMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "NETRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "GROSS AMT.",
        "field": "AMOUNT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "AMOUNT",
        "field": "amount",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DESP PC",
        "field": "ACTRPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DESP MTS",
        "field": "ACTRMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REPROC MILL",
        "field": "REPROCESS_MILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RE DATE",
        "field": "REPROCESS_DDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RE CHAL",
        "field": "REPROCESS_DESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STOCK MTS.",
        "field": "PENDMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "STOCK AMT",
        "field": "PENDAMOUNT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-105",
    "form": "TGREYREC",
    "setting": "GREY RECEIPT REPORT",
    "title": "Grey receipt report",
    "rawTitle": "GREY RECEIPT REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TGREYREC",
    "subtype": "GREYREC",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "PUR SR.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "WCHAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATED",
        "field": "WCHDAT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "WEAVERAC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "W. PCS.",
        "field": "WPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "W. MTS.",
        "field": "WMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "O RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "DESP PC",
        "field": "ACTRPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DESP MTS",
        "field": "ACTRMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "AMOUNT",
        "field": "amount",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GROSS AMT.",
        "field": "[WMTS]*[RATE]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "STOCK MTS.",
        "field": "PENDMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GROSS AMT.",
        "field": "GROSSAMT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "BILL AMOUNT",
        "field": "BILLAMT",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-106",
    "form": "TGREYRET",
    "setting": "GREY RETURN REPORT",
    "title": "Grey return report",
    "rawTitle": "GREY RETURN REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TGREYRET",
    "subtype": "GREYREC",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE",
        "field": "GREYRECDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP. NO.",
        "field": "DESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO.",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "RET PCS",
        "field": "ACTRPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RET MTS.",
        "field": "ACTRMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "PURRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "AMOUNT",
        "field": "ACTPENDamount",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "WEAVERAC",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-107",
    "form": "TGST_CHECK_ALL",
    "setting": "GSTR DATA-ENTRY PROBLEMS",
    "title": "GSTR data-entry problems",
    "rawTitle": "GSTR DATA-ENTRY PROBLEMS",
    "reportForm": "RGST",
    "section": "GST & COMPLIANCE",
    "recordSource": "TGST_CHECK_ALL",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "COMPANY",
        "field": "FIRM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CUSTOMER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY GSTIN",
        "field": "GSTIN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRAN TYPE",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "COUNT",
        "dec": 0
      },
      {
        "caption": "INVOICE TYPE",
        "field": "PUR_TYPE2",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "STATE CODE",
        "field": "STATE_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PROBLEM",
        "field": "PROBLEM",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESCRIPTION",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-108",
    "form": "TMILLDES",
    "setting": "MILL CHALLAN WITHOUT TAKA DETAIL",
    "title": "Mill challan without taka detail",
    "rawTitle": "MILL DESP. / PEND. REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TMILLDES",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "CHAL NO",
        "field": "ACTDESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP DATE",
        "field": "DDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "W. CHAL.",
        "field": "WCHAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PUR SR",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "WEAVERAC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "W. PCS.",
        "field": "WPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "W. MTS.",
        "field": "WMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL PC",
        "field": "ACTBALPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REMARK",
        "field": "DRMK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BAL MTS.",
        "field": "PENDMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "PURRATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "AMOUNT",
        "field": "amount",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC. MTS.",
        "field": "ACTRMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CO.",
        "field": "SHORTNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MARKA",
        "field": "DESIGN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MASTER NAME",
        "field": "MASTER",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-109",
    "form": "TMILLDES",
    "setting": "MILL DESP. / PEND. REPORT",
    "title": "Mill DESP. / PEND. report",
    "rawTitle": "MILL DESP. / PEND. REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TMILLDES",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "DESP DATE",
        "field": "DDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "ACTBILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHAL NO",
        "field": "ACTDESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LR NO",
        "field": "DESIGN",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PUR SR",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PROGRAM",
        "field": "DRMK",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "W. MTS.",
        "field": "WMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "W. PCS.",
        "field": "WPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL PC",
        "field": "ACTBALPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL MTS.",
        "field": "ACTPENDMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "O RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "BAL AMOUNT",
        "field": "ACTPENDAMOUNT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DAYS",
        "field": "DAYS",
        "agg": "AVG",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "GRP",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MASTER",
        "field": "MASTER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "ACTRMTS",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-110",
    "form": "TMILLDES",
    "setting": "MILL PROGRAM REPORT",
    "title": "Mill program report",
    "rawTitle": "MILL PROGRAM REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TMILLDES",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "CHAL NO",
        "field": "ACTDESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP DATE",
        "field": "DDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "D PCS",
        "field": "WPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "D. MTS.",
        "field": "WMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC MTS",
        "field": "CHECKER",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "REC DATE",
        "field": "CHECKER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "SHORT",
        "field": "EXPECT_SHORTAGE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "CUT",
        "field": "EXPECT_CUT",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "ESTI PCS",
        "field": "EXPECT_PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "CUT PCS",
        "field": "CHECKER",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-111",
    "form": "TMILLREG",
    "setting": "MILL REGISTER (COMPLETE)",
    "title": "Mill register (complete)",
    "rawTitle": "MILL REGISTER",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TMILLREG",
    "subtype": "DESPATCH",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "MILL",
        "field": "MILLNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHAL NO",
        "field": "ACTDESPNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESP DATE",
        "field": "DDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "LOT NO.",
        "field": "LOT",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DES PCS",
        "field": "WPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "DESP. MTS.",
        "field": "WMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "REC DATE",
        "field": "RECDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC PCS",
        "field": "RECWPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC. MTS.",
        "field": "RECRMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GREY MTS",
        "field": "RECWMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SHORTAGE",
        "field": "SHORTAGE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "SR.",
        "field": "JOBVNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "AMOUNT",
        "field": "amount",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "JOB RATE",
        "field": "JOBRATE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL PCS",
        "field": "ACTBALPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL. MTS.",
        "field": "ACTPENDMTS",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-112",
    "form": "TPURORD",
    "setting": "PURCHASE ORDERS REPORT",
    "title": "Purchase orders report",
    "rawTitle": "PURCHASE ORDERS REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TPURORD",
    "subtype": "ORDERS",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "ORD NO.",
        "field": "ORDERNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "qual",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "MTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "REC PCS",
        "field": "RPCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "REC MTS",
        "field": "RMTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL PCS",
        "field": "BAL_PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL MTS",
        "field": "BAL_MTS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "BROKER",
        "field": "broker",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "GRP",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "AVG WT",
        "field": "AVG_WT",
        "agg": "",
        "dec": 3
      },
      {
        "caption": "REC LOTS",
        "field": "RLOTS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL LOTS",
        "field": "BAL_LOTS",
        "agg": "SUM",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-113",
    "form": "TPURORDREG",
    "setting": "PURCHASE ORDERS -> GREY RECEIPT REPORT",
    "title": "Purchase orders -> grey receipt report",
    "rawTitle": "PURCHASE ORDERS -> GREY RECEIPT REPORT",
    "reportForm": "RMILLDES",
    "section": "GREY, MILLS & ORDERS",
    "recordSource": "TPURORDREG",
    "subtype": "ORDERS",
    "remark": "",
    "securityLevel": 2,
    "summaryOnly": false,
    "userReport": true,
    "columns": [
      {
        "caption": "ORD NO.",
        "field": "ORDERNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "QUALITY",
        "field": "qual",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS.",
        "field": "PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "BAL PCS",
        "field": "BAL_PCS",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "AVG",
        "dec": 2
      },
      {
        "caption": "WEAVER",
        "field": "GRP",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BROKER",
        "field": "broker",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL DT",
        "field": "REFDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL PARTY",
        "field": "REFCODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "REFBILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER",
        "field": "REFOTHERCODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "WEAVER DT",
        "field": "REFRRDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHALLAN",
        "field": "REFOTHERBILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC PCS",
        "field": "REFTOTPCS",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REC MTS",
        "field": "REFTOTMTS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "REFRATE",
        "agg": "",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-114",
    "form": "TRIALBALANCE",
    "setting": "BANK BALANCE REPORT",
    "title": "Bank balance report",
    "rawTitle": "BANK BALANCE REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TRIALBALANCE",
    "subtype": "",
    "remark": "CLEAR AND TOTAL BALANCES",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "CLEAR BALANCE",
        "field": "CLEARBAL",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL BALANCE",
        "field": "TOTALBAL",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-115",
    "form": "TRIALBALANCE",
    "setting": "VOUCHERS LISTING",
    "title": "Vouchers listing",
    "rawTitle": "VOUCHERS LIST",
    "reportForm": "RDOC",
    "section": "DOCUMENTS & COVERING LETTERS",
    "recordSource": "RDUDHAR",
    "subtype": "",
    "remark": "LIST VOUCHERS OF A PARTICULAR TRANSACTION",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "DATE..",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHQ./BILL",
        "field": "INTDOC",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CREDIT A/C",
        "field": "ACNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DEBIT A/C",
        "field": "REFNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "AMOUNT",
        "field": "DRAMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-116",
    "form": "TRIALBALANCEold",
    "setting": "LEDGER SUMMARY",
    "title": "Ledger summary",
    "rawTitle": "LEDGER SUMMARY",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TRIALBALANCEold",
    "subtype": "",
    "remark": "LEDGER SUMMARY",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "OPENING BAL.",
        "field": "ACTOP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DR. TRAN.",
        "field": "ACTDR",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CR. TRAN.",
        "field": "ACTCR",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CUR BALANCE",
        "field": "TOTALBAL",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-117",
    "form": "TRIALBALANCEold",
    "setting": "MERGED TRIAL BALANCE",
    "title": "Merged trial balance",
    "rawTitle": "MERGED TRIAL BALANCE",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TRIALBALANCEold",
    "subtype": "",
    "remark": "LEDGER SUMMARY",
    "securityLevel": 6,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "SVT BAL.",
        "field": "IIF([CNO]=1,[TOTALBAL],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SKT BAL.",
        "field": "IIF([CNO]=2,[TOTALBAL],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "STT BAL.",
        "field": "IIF([CNO]=3,[TOTALBAL],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "BAL.",
        "field": "IIF([CNO]=4,[TOTALBAL],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL BAL.",
        "field": "[TOTALBAL]",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-118",
    "form": "TRIALBALANCEold",
    "setting": "OPENING BALANCES",
    "title": "Opening balances",
    "rawTitle": "OPENING BALANCES",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TRIALBALANCEOLD",
    "subtype": "",
    "remark": "OPENING BALANCES",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "DEBIT",
        "field": "DROP",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CREDIT",
        "field": "CROP",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-119",
    "form": "TRIALBALANCEold",
    "setting": "PERIODIC LEDGER SUMMARY",
    "title": "Periodic ledger summary",
    "rawTitle": "LEDGER SUMMARY",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TRIALBALANCEold",
    "subtype": "",
    "remark": "LEDGER SUMMARY",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "DR. TRAN.",
        "field": "ACTDR",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CR. TRAN.",
        "field": "ACTCR",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-120",
    "form": "TRIALBALANCEold",
    "setting": "TCS ON RECEIPTS SUMMARY",
    "title": "TCS on receipts summary",
    "rawTitle": "RECEIPTS FOR TCS ON SALES",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TRIALBALANCEold",
    "subtype": "",
    "remark": "LEDGER SUMMARY",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "PAN NO",
        "field": "PNRNO",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "RECEIPTS OPENING",
        "field": "CRAMT_FROMDATE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "RECEIPTS IN PERIOD",
        "field": "CRAMT_MONTH",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL RECEIPTS",
        "field": "CRAMT_TODATE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TCS APPLICABLE ON",
        "field": "TCS_TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TCS %",
        "field": "TCS_RATE",
        "agg": "MAX",
        "dec": 3
      },
      {
        "caption": "TCS AMOUNT",
        "field": "TCS_AMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-121",
    "form": "TSTOCKCALC",
    "setting": "STOCK ESTIMATE",
    "title": "Stock estimate",
    "rawTitle": "STOCK ESTIMATE",
    "reportForm": "RSTOCK",
    "section": "STOCK & PRICE LISTS",
    "recordSource": "TSTOCKCALC",
    "subtype": "",
    "remark": "",
    "securityLevel": 6,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "OP STOCK",
        "field": "OPSTOCK",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PURCH+TRAD EXP",
        "field": "PURCH",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PROJECTED PUR",
        "field": "NETPURCH",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SALES - RG/DISC",
        "field": "SALES",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PROJECTED SALES",
        "field": "NETSALES",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "COST OF SALES",
        "field": "COSTSALES",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ESTIMATED STOCK",
        "field": "STOCKVALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "FINISH STOCK (ACTUAL)",
        "field": "[CNO]",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "COST (ACTUAL)",
        "field": "CNO",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "MILL STOCK",
        "field": "CNO",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "GREY AT GODOWN",
        "field": "CNO",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL ACT STOCK",
        "field": "CNO",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-122",
    "form": "TTAXFORMS",
    "setting": "TDS CERT REPORT",
    "title": "TDS cert report",
    "rawTitle": "TDS CERT REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TTAXFORMS",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "A/C NAME",
        "field": "CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TDSGROSS",
        "field": "TDSGROSS",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TDS RATE",
        "field": "TDSRATE",
        "agg": "",
        "dec": 4
      },
      {
        "caption": "DEP. AMT",
        "field": "DEPAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "DEP DATE",
        "field": "DEPDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DEP BANK",
        "field": "[BANK SHORT NAME]",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-123",
    "form": "TTAXFORMS",
    "setting": "TDS REGISTER",
    "title": "TDS register",
    "rawTitle": "TDS CERT REPORT",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TTAXFORMS",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "A/C NAME",
        "field": "CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TDS",
        "field": "DEPAMT",
        "agg": "SUM",
        "dec": 0
      },
      {
        "caption": "TDS RATE",
        "field": "TDSRATE",
        "agg": "",
        "dec": 4
      },
      {
        "caption": "TDSGROSS",
        "field": "TDSGROSS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "DEP DATE",
        "field": "DEPDATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DEP BANK",
        "field": "[BANK SHORT NAME]",
        "agg": "",
        "dec": 0
      }
    ]
  },
  {
    "id": "udr-124",
    "form": "TTDS94Q",
    "setting": "PURCHASE GOODS SUMMARY (194Q)",
    "title": "Purchase goods summary (194Q)",
    "rawTitle": "PURCHASE GOODS SUMMARY (194Q)",
    "reportForm": "RDLEDGER",
    "section": "LEDGERS & AGEING",
    "recordSource": "TTDS94Q",
    "subtype": "",
    "remark": "LEDGER SUMMARY",
    "securityLevel": 0,
    "summaryOnly": true,
    "userReport": false,
    "columns": [
      {
        "caption": "PAN NO",
        "field": "PNRNO",
        "agg": "MAX",
        "dec": 0
      },
      {
        "caption": "PURCHASE OPENING",
        "field": "CRAMT_FROMDATE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "PURCHASE IN PERIOD",
        "field": "CRAMT_MONTH",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TOTAL PURCHASES",
        "field": "CRAMT_TODATE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TDS APPLICABLE ON",
        "field": "TDS_TAXABLE_VALUE",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "TDS %",
        "field": "TDS_RATE",
        "agg": "MAX",
        "dec": 3
      },
      {
        "caption": "TDS AMOUNT",
        "field": "TDS_AMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-125",
    "form": "TUPDATES",
    "setting": "EDITING HISTORY",
    "title": "Editing history",
    "rawTitle": "EDITING HISTORY",
    "reportForm": "RWORK",
    "section": "AUDIT & USER WORK",
    "recordSource": "TUPDATES",
    "subtype": "",
    "remark": "",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "TYPE OF CHANGE",
        "field": "REPLACE([WORKTYPE],'CHALLAN-','')",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRAN TYPE",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "VNO",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL/DOC NO.",
        "field": "BILL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PARTY NAME",
        "field": "CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "HSN CODE",
        "field": "HSN_CODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DESCRIPTION/ITEM",
        "field": "QUAL",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "PCS",
        "field": "PCS",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MTS",
        "field": "MTS",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "RATE",
        "field": "RATE",
        "agg": "",
        "dec": 2
      },
      {
        "caption": "INV/TRAN VALUE",
        "field": "BILLAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "ORIGINAL USER",
        "field": "CREATOR",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "ORIGINAL TIME",
        "field": "CREATETIME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHANGE USER",
        "field": "UPDATER",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CHANGE DATE/TIME",
        "field": "TABLE_INSERT_TIME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REFERENCE A/C",
        "field": "REFCODE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "CGST",
        "field": "IIF([ADD_VATAMT]>0,[VATAMT],0)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "IGST",
        "field": "IIF([ADD_VATAMT]>0,0,VATAMT)",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "SGST",
        "field": "ADD_VATAMT",
        "agg": "SUM",
        "dec": 2
      }
    ]
  },
  {
    "id": "udr-126",
    "form": "TWORK",
    "setting": "USER WORK LIST",
    "title": "User work list",
    "rawTitle": "USER WORK LIST",
    "reportForm": "RWORK",
    "section": "AUDIT & USER WORK",
    "recordSource": "TWORK",
    "subtype": "",
    "remark": "USER WORK LIST",
    "securityLevel": 0,
    "summaryOnly": false,
    "userReport": false,
    "columns": [
      {
        "caption": "WORKTYPE",
        "field": "WORKTYPE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "TRAN.",
        "field": "SERIES",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "V NO.",
        "field": "VNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DATE",
        "field": "DATE",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "DEBIT AMT.",
        "field": "DRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CREDIT AMT.",
        "field": "CRAMT",
        "agg": "SUM",
        "dec": 2
      },
      {
        "caption": "CHQ/DOC.",
        "field": "DOCNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "BILL NO",
        "field": "BILLNO",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "MAIN A/C",
        "field": "ACNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "REF. A/C",
        "field": "REFNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "USER",
        "field": "USERNAME",
        "agg": "",
        "dec": 0
      },
      {
        "caption": "USERTIME",
        "field": "USERTIME",
        "agg": "",
        "dec": 0
      }
    ]
  }
];

export const EMPIRE_FORMPERM: EmpireFormPerm[] = [
  {
    "formName": "ACGROUP",
    "caption": "ACCOUNT GROUPS MANAGER",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "ATYPE",
    "caption": "ACCOUNT TYPES MANAGER",
    "subformName": "",
    "openLevel": 6,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [
      "ARVIND",
      "DIPAK"
    ],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BANKRECON",
    "caption": "BANK - RECONCILATION",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BANKS",
    "caption": "BANKS INFORMATION",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BILLDET",
    "caption": "TAKA DETAILS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BILLGREY",
    "caption": "GREY SALES/RETURN ENTRY 2011-1",
    "subformName": "BILLGREY",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BILLREC",
    "caption": "BILL - WISE DISCOUNT DETAILS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BILLS",
    "caption": "SALES BILLING SYSTEM",
    "subformName": "BILLDET",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BILLSDIR",
    "caption": "BILLS DIRECT ENTRY",
    "subformName": "BILLSDIR",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BILLSLET",
    "caption": "COVERING LETTER BILLS ENTRY",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "BUNDLES",
    "caption": "CHALLAN BUNDLE ENTRY",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CHALLAN",
    "caption": "SALES CHALLAN",
    "subformName": "BILLDET",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CHALLANEXTRA",
    "caption": "WORK REC. CHALLAN SYSTEM 2011-",
    "subformName": "BILLDET",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CHALLANHALF",
    "caption": "CHALLANHALF",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CITIES",
    "caption": "MARKETS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "COMMISSION",
    "caption": "INCENTIVE/OTHER PAYMENT ENTRY",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "COMPANY",
    "caption": "COMPANY INFORMATION MANAGER",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CONFIG",
    "caption": "CONFIGURATION",
    "subformName": "",
    "openLevel": 6,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [
      "ARVIND"
    ],
    "changeUsers": [
      "ARVIND"
    ],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "COSTING",
    "caption": "COSTING DETAILS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "COSTING_MILL",
    "caption": "MILL WISE PRICE LIST TP",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CUTDET",
    "caption": "CUTTING REPORT ENTRY",
    "subformName": "CUTTAKADET",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "CUTDET2",
    "caption": "MULTI-CUTTING ENTRY",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "DELETEDITEMS",
    "caption": "DELETED LEDGER ENTRIES LIST",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "desstock",
    "caption": "DESIGN-WISE OPEN. STOCK",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "DIREXP",
    "caption": "EXPENSES ENTRIES",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "EMAIL_VREPORT",
    "caption": "ONLINE EMAIL SENDING OPTIONS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "ERRORCHECK",
    "caption": "ERROR DETECTION AND CORRECTION",
    "subformName": "",
    "openLevel": 6,
    "changeLevel": 6,
    "deleteLevel": 6,
    "insertLevel": 6,
    "openUsers": [
      "ARVIND",
      "DIPAK",
      "RAJIV",
      "RAVI SWAMI"
    ],
    "changeUsers": [
      "ARVIND",
      "DIPAK",
      "RAJIV",
      "RAVI SWAMI"
    ],
    "deleteUsers": [
      "ARVIND",
      "DIPAK",
      "RAJIV",
      "RAVI SWAMI"
    ],
    "insertUsers": [
      "ARVIND",
      "DIPAK",
      "RAJIV",
      "RAVI SWAMI"
    ]
  },
  {
    "formName": "FINISH_STOCK_TFR",
    "caption": "2025-26",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "GREYRET",
    "caption": "GREY RETURN ENTRY MODULE",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "GST_ERRORCHECK",
    "caption": "GST Error-Detection and activa",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "HASTE",
    "caption": "HASTE LIST",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "IMAGE",
    "caption": "DESIGN WISE INWARD WITH PHOTOS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "ITEMCONS",
    "caption": "ITEM DEFINITION",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "JOBBILL",
    "caption": "MILL RECEIPT ENTRY",
    "subformName": "MILLREC",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "JOURNAL",
    "caption": "JOURNAL ENTRIES",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "LABEL",
    "caption": "LABEL PRINTING",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "LOGIN",
    "caption": "LOGIN",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "MARKET",
    "caption": "MARKETS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "MASTER",
    "caption": "ACCOUNTS INFORMATION MANAGER",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "MILLREC",
    "caption": "MILL - RECEIPT",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "MILLRECDET",
    "caption": "MILLRECDET",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "OPBAL",
    "caption": "OPENING BALANCES",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "ORDERS2",
    "caption": "ORDER-WISE MULTI-DESIGN PHOTO",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PIEGRAPH",
    "caption": "GRAPHS/CHARTS MODULE",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PINVTRN",
    "caption": "MILL DESPATCH ENTRY",
    "subformName": "PINVTRNDET",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PURBILL",
    "caption": "GREY PURCHASE ENTRY",
    "subformName": "PURBILLDET",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PURBILLDET",
    "caption": "GREY - RECEIPT",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PURCHALTRN",
    "caption": "TAKA DETAILS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PURORD",
    "caption": "PURCHASE ORDERS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PURTALLY",
    "caption": "DIRECT BILLS PAYMENT",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "PURTALLY2",
    "caption": "PAYMENT TALLY SYSTEM",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "QOPSTOCK",
    "caption": "QUAL WISE OPENING STOCK",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "QUAL",
    "caption": "QUALITY INFORMATION",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RBILLDAYS",
    "caption": "OUTSTANDING / PAYMENT REPORTS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RBILLDET",
    "caption": "SALES / PURCHASE DETAILED ANAL",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RCHEQUE",
    "caption": "CHEQUE PRINTING",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RCHEQUE1",
    "caption": "CHEQUE PRINTING",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RCHEQUEBOB",
    "caption": "CHEQUE PRINTING",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RCOSTING",
    "caption": "MILL RECEIPT / CUTTING / COSTI",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RDLEDGER",
    "caption": "MULTIPLE ACCOUNT LEDGERS INTER",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RDOC",
    "caption": "BILLS / SLIPS / DOCUMENTS / PR",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RECEIPT",
    "caption": "GEN. RECEIPT PAYMENTS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "REPORTGROUPING",
    "caption": "SELECT REPORT TYPE",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "REPORTOPTIONS",
    "caption": "REPORT FORMATTING OPTIONS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "ReportSHORTCUTS",
    "caption": "REPORTOPTIONS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RINTEREST",
    "caption": "ENTER INTEREST REPORT OPTIONS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RLEDGER",
    "caption": "LEDGER (SINGLE ACCOUNT)",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RMILLDES",
    "caption": "INVENTORY GREY & MILL DESPATCH",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RQSERIES",
    "caption": "MISCELLANOUS REPORTS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RSTOCK",
    "caption": "STOCK REPORTS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "RWORK",
    "caption": "USER BASED WORK REPORTS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEBILL",
    "caption": "SALEBILL",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEBILLNEW",
    "caption": "SALEBILLNEW",
    "subformName": "",
    "openLevel": 2,
    "changeLevel": 5,
    "deleteLevel": 5,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEBILLOLD",
    "caption": "SALEBILLOLD",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEBILLTRN",
    "caption": "SALECHALLAN",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [
      "ARVIND"
    ],
    "insertUsers": []
  },
  {
    "formName": "SALEBILLVA",
    "caption": "SALE BILL",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 4,
    "deleteLevel": 5,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEBILLVARSHA",
    "caption": "SALE BILL",
    "subformName": "",
    "openLevel": 2,
    "changeLevel": 5,
    "deleteLevel": 5,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEBILLVF",
    "caption": "SALE BILL",
    "subformName": "",
    "openLevel": 2,
    "changeLevel": 5,
    "deleteLevel": 5,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SALEREC",
    "caption": "BILL WISE RECEIPT PAYMENTS",
    "subformName": "BILLREC",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "Sareedes",
    "caption": "PLEASE ENTER DESIGN NOS.",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SCHEDULER",
    "caption": "APPOINTMENT SCHEDULER",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SCREENCOMP",
    "caption": "SCREEN SERIES LIST",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SCREENLIST",
    "caption": "SCREEN REGISTER ENTRY",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SERIES",
    "caption": "TRANSACTION TYPES",
    "subformName": "",
    "openLevel": 6,
    "changeLevel": 6,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [
      "ARVIND",
      "DIPAK"
    ],
    "changeUsers": [
      "ARVIND",
      "DIPAK"
    ],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SETTINGFIELDS",
    "caption": "ONLINE REPORT CHANGES",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SETTINGS",
    "caption": "USER DEFINED REPORTS / TABLES",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SMS_VREPORT",
    "caption": "SMS SENDING OPTIONS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SWITCHBOARD",
    "caption": "ADHAT 2003-04 DESKTOP",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "SWITCHFLASH",
    "caption": "FLASHER",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TAXFORMS",
    "caption": "TDS CERTIFICATE PREPARATION",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TBILLDET",
    "caption": "ITEM SALES/PUR. REPORT DESIGN",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TBILLS",
    "caption": "BILL REGISTER REPORT DESIGN",
    "subformName": "TBILLS",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TBILLS_EWB",
    "caption": "E-way Bill Bulk Generation Sys",
    "subformName": "TBILLS_EWB",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TBILLS_GP",
    "caption": "GATE-PASS ENTRY SYSTEM (SQL ON",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TCOSTING",
    "caption": "MILL RECEIPT / CUTTING / COSTI",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TDS_ADJUST",
    "caption": "TDS CHALLAN ADJUSTMENT",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TEMPSETTINGS",
    "caption": "ONLINE MODULE CUSTOMIZATION",
    "subformName": "",
    "openLevel": 6,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [
      "ARVIND",
      "DIPAK"
    ],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "TMILLDES",
    "caption": "RMILLDES",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "UDRS",
    "caption": "REPORT PERMISSIONS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "USERS",
    "caption": "USERS",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "VIEWLEDGER",
    "caption": "LEDGER - DYNAMIC VIEW",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  },
  {
    "formName": "WORKCHAL",
    "caption": "WORKCHAL",
    "subformName": "",
    "openLevel": 0,
    "changeLevel": 0,
    "deleteLevel": 0,
    "insertLevel": 0,
    "openUsers": [],
    "changeUsers": [],
    "deleteUsers": [],
    "insertUsers": []
  }
];
