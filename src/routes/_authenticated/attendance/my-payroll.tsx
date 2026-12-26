import { useCallback, useEffect, useState, type ReactNode } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import {
  performanceApi,
  type EmployeeBankAccount,
} from "@/lib/hr-workforce.api";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Banknote, Building2, CheckCircle2, CircleAlert, Download, Eye, EyeOff,
  FileText, Loader2, LockKeyhole, RefreshCw, ShieldCheck, Wallet,
} from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/my-payroll")({
  head: () => ({ meta: [{ title: "My Payroll & Payslips — DigiCRM AI" }] }),
  component: MyPayrollPage,
});

type Payslip = {
  id: number;
  tenant_id: number;
  payroll_cycle_id: number;
  user_id: number;
  employee_name?: string;
  cycle_name?: string;
  period_start: string;
  period_end: string;
  payment_date?: string | null;
  currency: string;
  working_days: string | number;
  paid_days: string | number;
  lop_days: string | number;
  gross_earnings: string | number;
  total_deductions: string | number;
  net_pay: string | number;
  status: string;
  finalized_at: string;
};

type Employee = { id: number; full_name: string; email?: string; role?: string };

const money = (value: string | number | null | undefined, currency = "INR") => {
  const amount = Number(value ?? 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: currency || "INR", maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
};

const dateLabel = (value?: string | null) => value
  ? new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
    })
  : "—";

function MyPayrollPage() {
  const { user, isAdmin, isManager, isExecutive, loading: authLoading } = useAuth();
  const role = String(user?.role || "").toLowerCase();
  const tenantAdmin = isAdmin && !isManager ? true : role === "admin";
  const executive = isExecutive || role === "executive";
  const canSeePayroll = tenantAdmin || executive;

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [payslips, setPayslips] = useState<Payslip[]>([]);
  const [bankAccount, setBankAccount] = useState<EmployeeBankAccount | null>(null);
  const [adminBankAccounts, setAdminBankAccounts] = useState<EmployeeBankAccount[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [bankDialog, setBankDialog] = useState(false);
  const [showAccountNumber, setShowAccountNumber] = useState(false);
  const [bankForm, setBankForm] = useState({
    account_holder_name: "", bank_name: "", account_number: "",
    confirm_account_number: "", ifsc_code: "", account_type: "savings" as "savings" | "current",
  });

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true); else setLoading(true);
    try {
      if (!canSeePayroll) {
        setPayslips([]);
        setBankAccount(null);
        setAdminBankAccounts([]);
        return;
      }
      const requests: Promise<unknown>[] = [
        apiFetch<Payslip[]>("/api/v1/performance/payslips"),
      ];
      if (executive) requests.push(performanceApi.getMyBankAccount());
      if (tenantAdmin) {
        requests.push(performanceApi.listAdminBankAccounts());
        requests.push(apiFetch<Employee[]>("/api/v1/users?limit=200"));
      }
      const results = await Promise.all(requests);
      setPayslips(Array.isArray(results[0]) ? results[0] as Payslip[] : []);
      let index = 1;
      if (executive) {
        setBankAccount((results[index] as EmployeeBankAccount | null) ?? null);
        index += 1;
      }
      if (tenantAdmin) {
        setAdminBankAccounts(Array.isArray(results[index]) ? results[index] as EmployeeBankAccount[] : []);
        setEmployees(Array.isArray(results[index + 1]) ? results[index + 1] as Employee[] : []);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load payroll information.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [canSeePayroll, executive, tenantAdmin]);

  useEffect(() => {
    if (!authLoading) void load();
  }, [authLoading, load]);

  const openBankEditor = () => {
    setBankForm({
      account_holder_name: bankAccount?.account_holder_name || user?.full_name || "",
      bank_name: bankAccount?.bank_name || "",
      account_number: "",
      confirm_account_number: "",
      ifsc_code: bankAccount?.ifsc_code || "",
      account_type: bankAccount?.account_type || "savings",
    });
    setShowAccountNumber(false);
    setBankDialog(true);
  };

  const saveBankDetails = async () => {
    const { account_holder_name, bank_name, account_number, confirm_account_number, ifsc_code, account_type } = bankForm;
    if (!account_holder_name.trim() || !bank_name.trim() || !ifsc_code.trim()) {
      toast.error("Complete all bank details before saving.");
      return;
    }
    if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(ifsc_code.trim())) {
      toast.error("Enter a valid 11-character IFSC code.");
      return;
    }
    if (!/^[0-9]{8,20}$/.test(account_number)) {
      toast.error("Enter a valid bank account number (8–20 digits).");
      return;
    }
    if (account_number !== confirm_account_number) {
      toast.error("The account numbers do not match.");
      return;
    }
    setSaving(true);
    try {
      const saved = await performanceApi.saveMyBankAccount({
        account_holder_name: account_holder_name.trim(),
        bank_name: bank_name.trim(),
        account_number,
        confirm_account_number,
        ifsc_code: ifsc_code.trim().toUpperCase(),
        account_type,
      });
      setBankAccount(saved);
      setBankDialog(false);
      toast.success("Bank details saved securely.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save bank details.");
    } finally {
      setSaving(false);
    }
  };

  const downloadPayslip = async (record: Payslip) => {
    setSaving(true);
    try {
      await performanceApi.downloadPayslip(record.id);
      toast.success("Payslip download started.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to download payslip.");
    } finally {
      setSaving(false);
    }
  };

  const employeeName = (id: number) =>
    employees.find((employee) => employee.id === id)?.full_name || `Employee #${id}`;

  if (authLoading || loading) {
    return <div className="flex min-h-[360px] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }

  if (isManager && !tenantAdmin) {
    return (
      <div className="space-y-4 p-4 md:p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Payroll &amp; Payslips</h1>
        <Alert><LockKeyhole className="h-4 w-4" /><AlertDescription>Payroll, payslips and employee bank details are confidential. Manager accounts do not have access to this section.</AlertDescription></Alert>
      </div>
    );
  }

  if (!canSeePayroll) {
    return (
      <div className="space-y-4 p-4 md:p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Payroll &amp; Payslips</h1>
        <Alert><LockKeyhole className="h-4 w-4" /><AlertDescription>This section is available only to Tenant Admins and employees viewing their own payroll information.</AlertDescription></Alert>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{tenantAdmin ? "Payroll & Payslips" : "My Payroll & Payslips"}</h1>
          <p className="text-sm text-muted-foreground">
            {tenantAdmin
              ? "View finalized payroll records and securely access employee bank details."
              : "View your finalized payslips and manage your own bank account details."}
          </p>
        </div>
        <Button variant="outline" onClick={() => void load(true)} disabled={refreshing}>
          {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}Refresh
        </Button>
      </div>

      {executive && (
        <Alert>
          <ShieldCheck className="h-4 w-4" />
          <AlertDescription>Your bank account number is encrypted when stored. The full number is not displayed after saving; only its last four digits are shown.</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard title="Finalized payslips" value={String(payslips.length)} detail="Available for secure download" icon={<FileText className="h-5 w-5" />} />
        <SummaryCard title="Latest net pay" value={payslips[0] ? money(payslips[0].net_pay, payslips[0].currency) : "—"} detail={payslips[0] ? `${dateLabel(payslips[0].period_start)} – ${dateLabel(payslips[0].period_end)}` : "No finalized payroll yet"} icon={<Wallet className="h-5 w-5" />} />
        <SummaryCard title="Bank account" value={executive ? (bankAccount ? `•••• ${bankAccount.account_number_last4}` : "Not added") : `${adminBankAccounts.length} on file`} detail={executive ? "Your registered payment account" : "Employee bank accounts"} icon={<Banknote className="h-5 w-5" />} />
      </div>

      {executive && (
        <Card>
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div><CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5" />My bank account</CardTitle><CardDescription>Used for payroll payment processing. You can edit only your own bank details.</CardDescription></div>
            <Button size="sm" onClick={openBankEditor}>{bankAccount ? "Update details" : "Add bank details"}</Button>
          </CardHeader>
          <CardContent>
            {bankAccount ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Info label="Account holder" value={bankAccount.account_holder_name} />
                <Info label="Bank name" value={bankAccount.bank_name} />
                <Info label="Account number" value={`•••• •••• ${bankAccount.account_number_last4}`} />
                <Info label="IFSC" value={bankAccount.ifsc_code} />
                <Info label="Account type" value={bankAccount.account_type === "savings" ? "Savings" : "Current"} />
                <div className="flex items-center gap-2 text-sm text-emerald-600"><CheckCircle2 className="h-4 w-4" />Bank details saved</div>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-6 text-center">
                <Banknote className="mx-auto h-8 w-8 text-muted-foreground" />
                <p className="mt-2 font-medium">No bank account added</p>
                <p className="mt-1 text-sm text-muted-foreground">Add your bank details so payroll can be prepared for payment.</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {tenantAdmin && (
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><LockKeyhole className="h-5 w-5" />Employee bank accounts</CardTitle><CardDescription>Confidential banking details are available to Tenant Admins only.</CardDescription></CardHeader>
          <CardContent>
            {adminBankAccounts.length ? (
              <Table><TableHeader><TableRow><TableHead>Employee</TableHead><TableHead>Account holder</TableHead><TableHead>Bank</TableHead><TableHead>Account number</TableHead><TableHead>IFSC</TableHead><TableHead>Type</TableHead></TableRow></TableHeader>
                <TableBody>{adminBankAccounts.map((account) => <TableRow key={account.id}>
                  <TableCell className="font-medium">{employeeName(account.employee_id)}</TableCell>
                  <TableCell>{account.account_holder_name}</TableCell><TableCell>{account.bank_name}</TableCell>
                  <TableCell>•••• {account.account_number_last4}</TableCell><TableCell>{account.ifsc_code}</TableCell>
                  <TableCell className="capitalize">{account.account_type}</TableCell>
                </TableRow>)}</TableBody>
              </Table>
            ) : <Empty text="No employee bank accounts have been submitted." />}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" />Finalized payslips</CardTitle><CardDescription>{tenantAdmin ? "Finalized payroll records across your tenant." : "Only your own finalized payslips are shown here."} Draft and unfinalized records are never listed.</CardDescription></CardHeader>
        <CardContent>
          {payslips.length ? (
            <div className="overflow-x-auto">
              <Table><TableHeader><TableRow>{tenantAdmin && <TableHead>Employee</TableHead>}<TableHead>Payroll period</TableHead><TableHead>Payment date</TableHead><TableHead>Gross earnings</TableHead><TableHead>Deductions</TableHead><TableHead>Net pay</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Payslip</TableHead></TableRow></TableHeader>
                <TableBody>{payslips.map((item) => <TableRow key={item.id}>
                  {tenantAdmin && <TableCell className="font-medium">{item.employee_name || employeeName(item.user_id)}</TableCell>}
                  <TableCell><div className="font-medium">{item.cycle_name || "Payroll"}</div><div className="text-xs text-muted-foreground">{dateLabel(item.period_start)} – {dateLabel(item.period_end)}</div></TableCell>
                  <TableCell>{dateLabel(item.payment_date)}</TableCell>
                  <TableCell>{money(item.gross_earnings, item.currency)}</TableCell>
                  <TableCell>{money(item.total_deductions, item.currency)}</TableCell>
                  <TableCell className="font-semibold">{money(item.net_pay, item.currency)}</TableCell>
                  <TableCell><Badge variant="default">Finalized</Badge></TableCell>
                  <TableCell className="text-right"><Button size="sm" variant="outline" disabled={saving} onClick={() => void downloadPayslip(item)}><Download className="mr-2 h-4 w-4" />PDF</Button></TableCell>
                </TableRow>)}</TableBody>
              </Table>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <FileText className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-2 font-medium">No finalized payslips available</p>
              <p className="mt-1 text-sm text-muted-foreground">Payslips will appear here once a payroll cycle has been finalized.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={bankDialog} onOpenChange={setBankDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>{bankAccount ? "Update bank account" : "Add bank account"}</DialogTitle><DialogDescription>Enter your own bank details. The account number is encrypted by the backend; confirmation is checked but never stored.</DialogDescription></DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2"><Label>Account holder name</Label><Input autoComplete="name" value={bankForm.account_holder_name} onChange={(e) => setBankForm({ ...bankForm, account_holder_name: e.target.value })} /></div>
            <div className="space-y-1 sm:col-span-2"><Label>Bank name</Label><Input value={bankForm.bank_name} onChange={(e) => setBankForm({ ...bankForm, bank_name: e.target.value })} placeholder="e.g. State Bank of India" /></div>
            <div className="space-y-1 sm:col-span-2"><Label>Account number</Label><div className="relative"><Input type={showAccountNumber ? "text" : "password"} inputMode="numeric" autoComplete="off" value={bankForm.account_number} onChange={(e) => setBankForm({ ...bankForm, account_number: e.target.value.replace(/\D/g, "").slice(0, 20) })} placeholder={bankAccount ? "Enter new account number to replace" : "Enter account number"} className="pr-10" /><Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8" onClick={() => setShowAccountNumber((value) => !value)} aria-label={showAccountNumber ? "Hide account number" : "Show account number"}>{showAccountNumber ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button></div></div>
            <div className="space-y-1 sm:col-span-2"><Label>Confirm account number</Label><Input type="password" inputMode="numeric" autoComplete="off" value={bankForm.confirm_account_number} onChange={(e) => setBankForm({ ...bankForm, confirm_account_number: e.target.value.replace(/\D/g, "").slice(0, 20) })} /></div>
            <div className="space-y-1"><Label>IFSC code</Label><Input maxLength={11} value={bankForm.ifsc_code} onChange={(e) => setBankForm({ ...bankForm, ifsc_code: e.target.value.toUpperCase() })} placeholder="ABCD0123456" /></div>
            <div className="space-y-1"><Label>Account type</Label><select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={bankForm.account_type} onChange={(e) => setBankForm({ ...bankForm, account_type: e.target.value as "savings" | "current" })}><option value="savings">Savings</option><option value="current">Current</option></select></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setBankDialog(false)}>Cancel</Button><Button disabled={saving} onClick={() => void saveBankDetails()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save securely</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SummaryCard({ title, value, detail, icon }: { title: string; value: string; detail: string; icon: ReactNode }) {
  return <Card><CardContent className="flex items-center justify-between p-4"><div className="min-w-0"><p className="text-sm text-muted-foreground">{title}</p><p className="mt-1 truncate text-xl font-semibold">{value}</p><p className="mt-1 text-xs text-muted-foreground">{detail}</p></div><div className="rounded-lg bg-muted p-2 text-muted-foreground">{icon}</div></CardContent></Card>;
}
function Info({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-sm font-medium">{value}</p></div>;
}
function Empty({ text }: { text: string }) {
  return <div className="py-6 text-center text-sm text-muted-foreground">{text}</div>;
}
