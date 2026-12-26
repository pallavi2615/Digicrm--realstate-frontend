import { useCallback, useEffect, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  CalendarDays,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/configure/holidays")({
  head: () => ({ meta: [{ title: "Holiday Calendar — DigiCRM AI" }] }),
  component: HolidayCalendarRoute,
});

type AttendanceHoliday = {
  id: number;
  name: string;
  description: string | null;
  holiday_date: string;
  scope: "tenant" | "branch";
  branch_reference: string | null;
  is_optional: boolean;
  status: "draft" | "published" | "cancelled";
  published_at: string | null;
};

type HolidayImportPreview = {
  year: number;
  filename?: string;
  source?: string;
  total_lines: number;
  valid_count: number;
  error_count: number;
  holidays: Array<{
    name: string;
    holiday_date: string;
    scope: "tenant";
    branch_reference: null;
    is_optional: boolean;
    source_line?: number;
  }>;
  errors: Array<{ line: number; value: string; error: string }>;
  existing_conflict_count: number;
  existing_conflicts: Array<{
    name: string;
    holiday_date: string;
    existing_holidays: string[];
  }>;
  message: string;
};

type HolidayDraft = {
  name: string;
  holiday_date: string;
  description: string;
  is_optional: boolean;
};

const makeEmptyDraft = (year: number): HolidayDraft => ({
  name: "",
  holiday_date: `${year}-01-01`,
  description: "",
  is_optional: false,
});

function HolidayCalendarPage() {
  const { isAdmin, isManager, isSuperAdmin } = useAuth();
  const canViewCalendar = !isSuperAdmin && (isAdmin || isManager);
  const canManageCalendar = isAdmin && !isSuperAdmin;

  const [holidayYear, setHolidayYear] = useState(new Date().getFullYear());
  const [holidayItems, setHolidayItems] = useState<AttendanceHoliday[]>([]);
  const [holidayLoading, setHolidayLoading] = useState(false);
  const [holidayDrafts, setHolidayDrafts] = useState<HolidayDraft[]>([
    makeEmptyDraft(new Date().getFullYear()),
  ]);
  const [holidaySaving, setHolidaySaving] = useState(false);
  const [holidayPublishing, setHolidayPublishing] = useState(false);
  const [holidayImportPreview, setHolidayImportPreview] =
    useState<HolidayImportPreview | null>(null);
  const [holidayImportFile, setHolidayImportFile] = useState<File | null>(null);
  const [holidayImportText, setHolidayImportText] = useState("");
  const [holidayImporting, setHolidayImporting] = useState(false);
  const [holidayImportCommitting, setHolidayImportCommitting] = useState(false);
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const loadHolidayCalendar = useCallback(async () => {
    if (!canViewCalendar) return;
    setHolidayLoading(true);
    try {
      const [published, drafts] = await Promise.all([
        apiFetch<{ items?: AttendanceHoliday[] }>(
          `/api/v1/attendance/holidays?year=${holidayYear}&holiday_status=published`
        ),
        apiFetch<{ items?: AttendanceHoliday[] }>(
          `/api/v1/attendance/holidays?year=${holidayYear}&holiday_status=draft`
        ),
      ]);
      const combined = [...(published?.items || []), ...(drafts?.items || [])];
      combined.sort(
        (a, b) =>
          a.holiday_date.localeCompare(b.holiday_date) ||
          a.name.localeCompare(b.name)
      );
      setHolidayItems(combined);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load the holiday calendar."
      );
    } finally {
      setHolidayLoading(false);
    }
  }, [canViewCalendar, holidayYear]);

  useEffect(() => {
    if (canViewCalendar) void loadHolidayCalendar();
  }, [canViewCalendar, loadHolidayCalendar]);

  useEffect(() => {
    setHolidayDrafts((current) =>
      current.map((item) => ({
        ...item,
        holiday_date:
          item.holiday_date.slice(0, 4) === String(holidayYear)
            ? item.holiday_date
            : `${holidayYear}-01-01`,
      }))
    );
    setHolidayImportPreview(null);
  }, [holidayYear]);

  const updateHolidayDraft = (index: number, patch: Partial<HolidayDraft>) => {
    setHolidayDrafts((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item
      )
    );
  };

  const saveHolidayDrafts = async () => {
    if (!canManageCalendar) return;
    const valid = holidayDrafts.filter(
      (item) => item.name.trim() && item.holiday_date
    );
    if (!valid.length) {
      toast.error("Add at least one holiday name and date.");
      return;
    }
    if (
      valid.some(
        (item) =>
          !/^\d{4}-\d{2}-\d{2}$/.test(item.holiday_date) ||
          Number(item.holiday_date.slice(0, 4)) !== holidayYear
      )
    ) {
      toast.error(`Use valid dates within ${holidayYear}.`);
      return;
    }
    setHolidaySaving(true);
    try {
      await apiFetch("/api/v1/attendance/holidays/bulk", {
        method: "POST",
        body: JSON.stringify({
          source: "manual",
          holidays: valid.map((item) => ({
            name: item.name.trim(),
            holiday_date: item.holiday_date,
            description: item.description.trim() || null,
            scope: "tenant",
            branch_reference: null,
            is_optional: item.is_optional,
          })),
        }),
      });
      toast.success(
        `${valid.length} holiday(s) saved as drafts. Publish them to activate the calendar.`
      );
      setHolidayDrafts([makeEmptyDraft(holidayYear)]);
      await loadHolidayCalendar();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to save holiday entries."
      );
    } finally {
      setHolidaySaving(false);
    }
  };

  const previewHolidayImport = async () => {
    if (!canManageCalendar) return;
    if (holidayImportFile && holidayImportText.trim()) {
      toast.error("Choose either a TXT/PDF file or paste text, not both.");
      return;
    }
    if (!holidayImportFile && !holidayImportText.trim()) {
      toast.error("Select a TXT/PDF file or paste the annual holiday list first.");
      return;
    }
    if (holidayImportFile && holidayImportFile.size > 5 * 1024 * 1024) {
      toast.error("The selected file exceeds the 5 MB limit.");
      return;
    }
    setHolidayImporting(true);
    setHolidayImportPreview(null);
    try {
      let result: HolidayImportPreview;
      if (holidayImportFile) {
        const formData = new FormData();
        formData.append("file", holidayImportFile);
        result = await apiFetch<HolidayImportPreview>(
          `/api/v1/attendance/holidays/import/file/preview?year=${holidayYear}`,
          { method: "POST", body: formData }
        );
      } else {
        result = await apiFetch<HolidayImportPreview>(
          "/api/v1/attendance/holidays/import/preview",
          {
            method: "POST",
            body: JSON.stringify({ text: holidayImportText, year: holidayYear }),
          }
        );
      }
      setHolidayImportPreview(result);
      if (result.valid_count > 0) {
        toast.success(
          `${result.valid_count} holiday(s) parsed. Review the preview before importing.`
        );
      } else {
        toast.error(
          "No valid holidays were found. Check the format and parsing errors below."
        );
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to preview this holiday import."
      );
    } finally {
      setHolidayImporting(false);
    }
  };

  const commitHolidayImport = async () => {
    if (!canManageCalendar || !holidayImportPreview?.holidays?.length) return;
    if (holidayImportPreview.error_count > 0) {
      toast.error(
        "Fix or remove the invalid lines before importing. The preview contains parsing errors."
      );
      return;
    }
    if (holidayImportPreview.existing_conflict_count > 0) {
      toast.error(
        "Resolve existing-date conflicts before importing to avoid duplicate holidays."
      );
      return;
    }
    setHolidayImportCommitting(true);
    try {
      const result = await apiFetch<{ count?: number; message?: string }>(
        "/api/v1/attendance/holidays/import/commit",
        {
          method: "POST",
          body: JSON.stringify({
            year: holidayYear,
            holidays: holidayImportPreview.holidays.map((item) => ({
              name: item.name,
              holiday_date: item.holiday_date,
              description: null,
              scope: "tenant",
              branch_reference: null,
              is_optional: false,
            })),
            publish_immediately: false,
            replace_existing_year: false,
          }),
        }
      );
      toast.success(
        result?.message ||
          `${result?.count ?? holidayImportPreview.valid_count} holidays imported as drafts.`
      );
      setHolidayImportPreview(null);
      setHolidayImportFile(null);
      setHolidayImportText("");
      await loadHolidayCalendar();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to import the holiday calendar."
      );
    } finally {
      setHolidayImportCommitting(false);
    }
  };

  const publishHolidayDrafts = async () => {
    if (!canManageCalendar) return;
    const ids = holidayItems
      .filter((item) => item.status === "draft")
      .map((item) => item.id);
    if (!ids.length) {
      toast.error("There are no draft holidays to publish for this year.");
      return;
    }
    setHolidayPublishing(true);
    try {
      await apiFetch("/api/v1/attendance/holidays/publish", {
        method: "POST",
        body: JSON.stringify({ holiday_ids: ids }),
      });
      toast.success(`${ids.length} holiday(s) published.`);
      await loadHolidayCalendar();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to publish holidays."
      );
    } finally {
      setHolidayPublishing(false);
    }
  };

  const cancelHoliday = async (holiday: AttendanceHoliday) => {
    if (!canManageCalendar) return;
    const reason = window.prompt(`Why are you cancelling "${holiday.name}"?`);
    if (!reason?.trim()) return;
    setCancellingId(holiday.id);
    try {
      await apiFetch(`/api/v1/attendance/holidays/${holiday.id}/cancel`, {
        method: "POST",
        body: JSON.stringify({ reason: reason.trim() }),
      });
      toast.success("Holiday cancelled.");
      await loadHolidayCalendar();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to cancel this holiday."
      );
    } finally {
      setCancellingId(null);
    }
  };

  if (!canViewCalendar) {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Holiday Calendar</h1>
          <p className="text-sm text-muted-foreground">
            Review the tenant attendance holiday calendar.
          </p>
        </div>
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            Your role does not have access to this calendar.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Holiday Calendar</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Maintain the tenant holiday list. New entries remain drafts until an Admin publishes them.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="holiday-year">Year</Label>
          <Input
            id="holiday-year"
            type="number"
            min="1900"
            max="2200"
            className="w-28"
            value={holidayYear}
            onChange={(event) =>
              setHolidayYear(Number(event.target.value) || new Date().getFullYear())
            }
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadHolidayCalendar()}
            disabled={holidayLoading}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {canManageCalendar && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import annual holiday calendar
            </CardTitle>
            <CardDescription>
              Upload a TXT or text-based PDF, or paste a holiday list. Review extracted dates, parsing errors and duplicate-date conflicts before creating drafts. Scanned/image-only PDFs are not supported.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="holiday-import-file">Upload TXT or PDF</Label>
                <Input
                  id="holiday-import-file"
                  type="file"
                  accept=".txt,.pdf,text/plain,application/pdf"
                  onChange={(event) => {
                    setHolidayImportFile(event.target.files?.[0] || null);
                    setHolidayImportPreview(null);
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  Maximum file size: 5 MB. PDF must contain selectable text.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="holiday-import-text">Or paste holiday list</Label>
                <textarea
                  id="holiday-import-text"
                  className="min-h-28 w-full rounded-md border bg-background px-3 py-2 text-sm"
                  placeholder={"26-01-2027, Republic Day\n15-08-2027, Independence Day"}
                  value={holidayImportText}
                  onChange={(event) => {
                    setHolidayImportText(event.target.value);
                    setHolidayImportPreview(null);
                  }}
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => void previewHolidayImport()}
                disabled={holidayImporting || holidayImportCommitting}
              >
                {holidayImporting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="mr-2 h-4 w-4" />
                )}
                Preview import
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setHolidayImportFile(null);
                  setHolidayImportText("");
                  setHolidayImportPreview(null);
                }}
              >
                <X className="mr-2 h-4 w-4" />
                Clear import
              </Button>
            </div>

            {holidayImportPreview && (
              <div className="space-y-3 rounded-lg border bg-muted/20 p-4">
                <div className="flex flex-wrap gap-4 text-sm">
                  <span><strong>{holidayImportPreview.valid_count}</strong> valid</span>
                  <span><strong>{holidayImportPreview.error_count}</strong> parsing errors</span>
                  <span><strong>{holidayImportPreview.existing_conflict_count}</strong> existing-date conflicts</span>
                </div>
                {holidayImportPreview.holidays.length > 0 && (
                  <div className="max-h-64 overflow-auto rounded-md border">
                    <table className="w-full text-sm">
                      <thead className="sticky top-0 bg-muted">
                        <tr>
                          <th className="p-2 text-left">Date</th>
                          <th className="p-2 text-left">Holiday</th>
                        </tr>
                      </thead>
                      <tbody>
                        {holidayImportPreview.holidays.map((item, index) => (
                          <tr key={`${item.holiday_date}-${index}`} className="border-t">
                            <td className="p-2">{item.holiday_date}</td>
                            <td className="p-2">{item.name}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {holidayImportPreview.errors.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-destructive">Parsing errors</p>
                    {holidayImportPreview.errors.map((item, index) => (
                      <p key={`${item.line}-${index}`} className="text-xs text-destructive">
                        Line {item.line}: {item.error} <span className="text-muted-foreground">({item.value})</span>
                      </p>
                    ))}
                  </div>
                )}
                {holidayImportPreview.existing_conflicts.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-destructive">Dates already present in this calendar</p>
                    {holidayImportPreview.existing_conflicts.map((item, index) => (
                      <p key={`${item.holiday_date}-${index}`} className="text-xs">
                        {item.holiday_date}: {item.name} — already has {item.existing_holidays.join(", ")}
                      </p>
                    ))}
                  </div>
                )}
                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={() => void commitHolidayImport()}
                    disabled={
                      holidayImportCommitting ||
                      holidayImportPreview.valid_count === 0 ||
                      holidayImportPreview.error_count > 0 ||
                      holidayImportPreview.existing_conflict_count > 0
                    }
                  >
                    {holidayImportCommitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    Confirm import as drafts
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {canManageCalendar && (
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle>Add holidays manually</CardTitle>
                <CardDescription>
                  Add tenant-wide holidays individually or in batches. Save them as drafts before publishing.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setHolidayDrafts((current) => [...current, makeEmptyDraft(holidayYear)])
                }
              >
                <Plus className="mr-2 h-4 w-4" />
                Add row
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {holidayDrafts.map((item, index) => (
              <div key={index} className="grid gap-3 rounded-lg border p-3 md:grid-cols-12">
                <div className="space-y-1 md:col-span-4">
                  <Label htmlFor={`holiday-name-${index}`}>Holiday name</Label>
                  <Input
                    id={`holiday-name-${index}`}
                    placeholder="e.g. Republic Day"
                    value={item.name}
                    onChange={(event) => updateHolidayDraft(index, { name: event.target.value })}
                  />
                </div>
                <div className="space-y-1 md:col-span-3">
                  <Label htmlFor={`holiday-date-${index}`}>Date</Label>
                  <Input
                    id={`holiday-date-${index}`}
                    type="date"
                    value={item.holiday_date}
                    onChange={(event) => updateHolidayDraft(index, { holiday_date: event.target.value })}
                  />
                </div>
                <div className="space-y-1 md:col-span-3">
                  <Label htmlFor={`holiday-description-${index}`}>Description (optional)</Label>
                  <Input
                    id={`holiday-description-${index}`}
                    value={item.description}
                    onChange={(event) => updateHolidayDraft(index, { description: event.target.value })}
                  />
                </div>
                <div className="flex items-end justify-between gap-2 md:col-span-2">
                  <div className="flex items-center gap-2 pb-2">
                    <Switch
                      id={`holiday-optional-${index}`}
                      checked={item.is_optional}
                      onCheckedChange={(checked) => updateHolidayDraft(index, { is_optional: checked })}
                    />
                    <Label htmlFor={`holiday-optional-${index}`} className="text-xs">Optional</Label>
                  </div>
                  {holidayDrafts.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Remove holiday row"
                      onClick={() =>
                        setHolidayDrafts((current) =>
                          current.filter((_, itemIndex) => itemIndex !== index)
                        )
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={() => void saveHolidayDrafts()}
                disabled={holidaySaving}
              >
                {holidaySaving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                Save as drafts
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5" />
                {holidayYear} holiday list
              </CardTitle>
              <CardDescription>
                Published holidays are used by attendance work-calendar calculations. Drafts are not active until published.
              </CardDescription>
            </div>
            {canManageCalendar && (
              <Button
                type="button"
                onClick={() => void publishHolidayDrafts()}
                disabled={
                  holidayPublishing ||
                  holidayLoading ||
                  !holidayItems.some((item) => item.status === "draft")
                }
              >
                {holidayPublishing ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <CalendarDays className="mr-2 h-4 w-4" />
                )}
                Publish all drafts
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {holidayLoading ? (
            <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading holidays…
            </div>
          ) : holidayItems.length === 0 ? (
            <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              No published or draft holidays found for {holidayYear}.
            </p>
          ) : (
            holidayItems.map((holiday) => (
              <div
                key={holiday.id}
                className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-medium">{holiday.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(`${holiday.holiday_date}T00:00:00`).toLocaleDateString(
                      undefined,
                      { day: "numeric", month: "long", year: "numeric" }
                    )}
                    {holiday.is_optional ? " · Optional holiday" : " · Mandatory holiday"}
                  </p>
                  {holiday.description && (
                    <p className="mt-1 text-xs text-muted-foreground">{holiday.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      holiday.status === "published"
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    {holiday.status}
                  </span>
                  {canManageCalendar && holiday.status !== "cancelled" && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => void cancelHoliday(holiday)}
                      disabled={cancellingId === holiday.id}
                    >
                      {cancellingId === holiday.id ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : null}
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function HolidayCalendarRoute() {
  return <HolidayCalendarPage />;
}
