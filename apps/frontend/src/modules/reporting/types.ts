import type {
  BudgetVsActualReport,
  FinancialReconciliationReport,
  FinalProgrammeReport,
  InventoryStatusBalanceReport,
  ProgrammeExpenditureReport,
  ProgrammeIncomeReport,
  ProgrammeReport,
  TransactionVoucherStatusReport,
} from "@tms/contracts";

export type ReportData = {
  programmes: ProgrammeReport[];
  income: ProgrammeIncomeReport[];
  expenditure: ProgrammeExpenditureReport[];
  status: TransactionVoucherStatusReport;
  inventory: InventoryStatusBalanceReport;
  budgetVsActual: BudgetVsActualReport[];
  reconciliation: FinancialReconciliationReport;
  final: FinalProgrammeReport[];
};

export type ReportKey = keyof ReportData;

export type CreateProgrammeRequest = {
  programmeCode: string;
  programmeName: string;
  description?: string;
  startDate: string;
  endDate?: string;
  status: string;
};

export type CreateBudgetRequest = {
  programmeId: number;
  category: string;
  budgetAmount: number;
  startDate: string;
  endDate: string;
  status: string;
};

export type CreatedProgramme = {
  programmeId: number;
  programmeCode: string;
  programmeName: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  status: string;
  createdAt: string;
};

export type CreatedBudget = {
  budgetId: number;
  programmeId: number;
  category: string;
  budgetAmount: number | string;
  startDate: string;
  endDate: string;
  status: string;
  createdAt: string;
};

export type ReconciliationRow = {
  status: "Matched" | "Unmatched" | "Amount Mismatch";
  voucherNumber: string | null;
  transactionNumber: string | null;
  expectedAmount: number | null;
  actualAmount: number | null;
  difference: number | null;
};
