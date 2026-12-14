import { defineRoute } from "@/lib/router-compat";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { BookOpen, FileUp, Plus, RefreshCw, Search, Trash2, Eye, Save, X, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createTaskVocalKnowledgeDocument,
  deleteTaskVocalKnowledgeDocument,
  getTaskVocalKnowledgeDocument,
  getTaskVocalKnowledgeDocuments,
  replaceTaskVocalKnowledgeDocument,
  searchTaskVocalKnowledge,
  uploadTaskVocalKnowledgeFiles,
  type TaskVocalPayload,
} from "@/lib/communication.api";

export const Route = defineRoute("/_authenticated/taskvocal/knowledge")({
  head: () => ({ meta: [{ title: "Knowledge Base — TaskVocal | DigiCRM AI" }] }),
  component: TaskVocalKnowledgePage,
});

type DocumentRow = Record<string, unknown> & {
  name?: string;
  doc_name?: string;
  document_name?: string;
  id?: string | number;
  filename?: string;
  title?: string;
};

function unwrapDocuments(value: unknown): DocumentRow[] {
  if (Array.isArray(value)) return value.filter((item): item is DocumentRow => !!item && typeof item === "object");
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["items", "documents", "data", "results"] ) {
      const candidate = record[key];
      if (Array.isArray(candidate)) return candidate.filter((item): item is DocumentRow => !!item && typeof item === "object");
    }
  }
  return [];
}

function documentName(document: DocumentRow): string {
  const value = document.doc_name ?? document.document_name ?? document.name ?? document.filename ?? document.id;
  return value == null ? "" : String(value);
}

function documentTitle(document: DocumentRow): string {
  return String(document.title ?? document.name ?? document.doc_name ?? document.filename ?? document.id ?? "Knowledge document");
}

function TaskVocalKnowledgePage() {
  const [documents, setDocuments] = useState<DocumentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [filter, setFilter] = useState("");
  const [editorMode, setEditorMode] = useState<"create" | "edit" | null>(null);
  const [editingName, setEditingName] = useState<string | null>(null);
  const [payloadText, setPayloadText] = useState('{\n  "name": "",\n  "content": ""\n}');
  const [detailName, setDetailName] = useState<string | null>(null);
  const [detail, setDetail] = useState<unknown>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [searchPayload, setSearchPayload] = useState('{\n  "query": ""\n}');
  const [searchResult, setSearchResult] = useState<unknown>(null);
  const [searching, setSearching] = useState(false);

  const loadDocuments = async () => {
    setLoading(true);
    try {
      setDocuments(unwrapDocuments(await getTaskVocalKnowledgeDocuments<unknown>()));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load knowledge documents.");
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadDocuments(); }, []);

  const filteredDocuments = useMemo(() => {
    const term = filter.trim().toLowerCase();
    return term ? documents.filter((doc) => `${documentTitle(doc)} ${documentName(doc)}`.toLowerCase().includes(term)) : documents;
  }, [documents, filter]);

  const openCreate = () => {
    setEditingName(null);
    setPayloadText('{\n  "name": "",\n  "content": ""\n}');
    setEditorMode("create");
  };

  const openEdit = async (name: string) => {
    if (!name) { toast.error("The provider did not return a document name."); return; }
    setDetailLoading(true);
    try {
      const result = await getTaskVocalKnowledgeDocument<unknown>(name);
      setEditingName(name);
      setPayloadText(JSON.stringify(result, null, 2));
      setEditorMode("edit");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not retrieve this document.");
    } finally {
      setDetailLoading(false);
    }
  };

  const saveDocument = async () => {
    let payload: TaskVocalPayload;
    try {
      const parsed: unknown = JSON.parse(payloadText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) { toast.error("Document configuration must be a JSON object."); return; }
      payload = parsed as TaskVocalPayload;
      if (!Object.keys(payload).length) { toast.error("Enter a document payload before saving."); return; }
    } catch { toast.error("The JSON configuration is invalid."); return; }
    setSaving(true);
    try {
      if (editorMode === "edit" && editingName) {
        await replaceTaskVocalKnowledgeDocument(editingName, payload);
        toast.success("Knowledge document replacement request completed.");
      } else {
        await createTaskVocalKnowledgeDocument(payload);
        toast.success("Knowledge document creation request completed.");
      }
      setEditorMode(null);
      await loadDocuments();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not save the knowledge document."); }
    finally { setSaving(false); }
  };

  const uploadSelectedFiles = async () => {
    if (!selectedFiles.length) { toast.error("Choose at least one file first."); return; }
    setUploading(true);
    try {
      await uploadTaskVocalKnowledgeFiles(selectedFiles);
      toast.success("Knowledge file upload request completed.");
      setSelectedFiles([]);
      const input = document.getElementById("taskvocal-knowledge-files") as HTMLInputElement | null;
      if (input) input.value = "";
      await loadDocuments();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not upload knowledge files."); }
    finally { setUploading(false); }
  };

  const viewDocument = async (name: string) => {
    if (!name) { toast.error("The provider did not return a document name."); return; }
    setDetailName(name); setDetail(null); setDetailLoading(true);
    try { setDetail(await getTaskVocalKnowledgeDocument<unknown>(name)); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not retrieve this document."); setDetailName(null); }
    finally { setDetailLoading(false); }
  };

  const removeDocument = async (name: string) => {
    if (!name) { toast.error("The provider did not return a document name."); return; }
    if (!window.confirm(`Delete knowledge document “${name}”? This cannot be undone.`)) return;
    try { await deleteTaskVocalKnowledgeDocument(name); toast.success("Knowledge document deletion request completed."); await loadDocuments(); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not delete the document."); }
  };

  const runSearch = async () => {
    let payload: TaskVocalPayload;
    try {
      const parsed: unknown = JSON.parse(searchPayload);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || !Object.keys(parsed).length) { toast.error("Enter a non-empty JSON search payload."); return; }
      payload = parsed as TaskVocalPayload;
    } catch { toast.error("The search JSON is invalid."); return; }
    setSearching(true);
    try { setSearchResult(await searchTaskVocalKnowledge<unknown>(payload)); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Knowledge search failed."); }
    finally { setSearching(false); }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"><div className="rounded-lg bg-primary/10 p-2"><BookOpen className="h-6 w-6 text-primary" /></div><div><h1 className="text-2xl font-bold">Knowledge Base</h1><p className="text-sm text-muted-foreground">Manage the documents and files available to your TaskVocal AI agents.</p></div></div>
        <Button variant="outline" onClick={() => void loadDocuments()} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><FileUp className="h-4 w-4" />Upload knowledge files</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2"><Label htmlFor="taskvocal-knowledge-files">Choose files</Label><Input id="taskvocal-knowledge-files" type="file" multiple onChange={(event) => setSelectedFiles(Array.from(event.target.files ?? []))} /></div>
            {selectedFiles.length > 0 && <p className="text-xs text-muted-foreground">{selectedFiles.length} file(s) selected · {selectedFiles.map((file) => file.name).join(", ")}</p>}
            <Button onClick={() => void uploadSelectedFiles()} disabled={uploading || selectedFiles.length === 0}>{uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}Upload files</Button>
            <p className="text-xs text-muted-foreground">Files are sent as multipart uploads using the backend’s `files` field. Supported file types and size limits are determined by TaskVocal.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Plus className="h-4 w-4" />Add a text document</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">Create a document using TaskVocal’s provider-defined JSON format.</p>
            <Button variant="outline" onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Open document editor</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">Indexed documents</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter documents by name…" className="max-w-sm" />
          {loading ? <div className="flex justify-center gap-2 py-10 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading documents…</div> : filteredDocuments.length === 0 ? <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">{documents.length ? "No matching documents." : "No documents returned by TaskVocal yet. Upload files or add a text document."}</div> : (
            <div className="divide-y rounded-lg border">{filteredDocuments.map((doc, index) => { const name = documentName(doc); return <div key={name || index} className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="truncate text-sm font-medium">{documentTitle(doc)}</p><p className="truncate text-xs text-muted-foreground">{name || "Document name not returned"}</p></div><div className="flex flex-wrap gap-2"><Button size="sm" variant="outline" onClick={() => void viewDocument(name)} disabled={!name || detailLoading}><Eye className="mr-1.5 h-3.5 w-3.5" />View</Button><Button size="sm" variant="outline" onClick={() => void openEdit(name)} disabled={!name || detailLoading}>Edit JSON</Button><Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => void removeDocument(name)} disabled={!name}><Trash2 className="mr-1.5 h-3.5 w-3.5" />Delete</Button></div></div>; })}</div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Search className="h-4 w-4" />Search knowledge base</CardTitle></CardHeader>
        <CardContent className="space-y-3"><p className="text-sm text-muted-foreground">Run a provider-side semantic search. Supply the exact JSON fields required by your TaskVocal API account.</p><Textarea value={searchPayload} onChange={(event) => setSearchPayload(event.target.value)} rows={4} className="font-mono text-xs" spellCheck={false} /><Button onClick={() => void runSearch()} disabled={searching}>{searching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}Search</Button>{searchResult !== null && <pre className="max-h-80 overflow-auto rounded-lg bg-muted p-3 text-xs">{JSON.stringify(searchResult, null, 2)}</pre>}</CardContent>
      </Card>

      {editorMode && <Card className="border-primary/30"><CardHeader className="flex flex-row items-center justify-between space-y-0"><div><CardTitle>{editorMode === "create" ? "Create knowledge document" : `Edit: ${editingName}`}</CardTitle><p className="mt-1 text-sm text-muted-foreground">Use TaskVocal’s documented JSON schema for this operation.</p></div><Button variant="ghost" size="icon" onClick={() => setEditorMode(null)} aria-label="Close editor"><X className="h-4 w-4" /></Button></CardHeader><CardContent className="space-y-3"><div className="flex items-start gap-2 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />The backend does not define the provider’s document fields. This editor forwards the JSON unchanged; avoid submitting fields that TaskVocal does not accept.</div><Label htmlFor="taskvocal-document-json">Document JSON</Label><Textarea id="taskvocal-document-json" value={payloadText} onChange={(event) => setPayloadText(event.target.value)} rows={14} className="font-mono text-xs" spellCheck={false} /><div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditorMode(null)} disabled={saving}>Cancel</Button><Button onClick={() => void saveDocument()} disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}{editorMode === "create" ? "Create document" : "Replace document"}</Button></div></CardContent></Card>}

      {detailName && <Card><CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle className="text-base">Document details: {detailName}</CardTitle><Button variant="ghost" size="icon" onClick={() => { setDetailName(null); setDetail(null); }} aria-label="Close document details"><X className="h-4 w-4" /></Button></CardHeader><CardContent>{detailLoading ? <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading document…</div> : <pre className="max-h-96 overflow-auto rounded-lg bg-muted p-3 text-xs">{JSON.stringify(detail, null, 2)}</pre>}</CardContent></Card>}
    </div>
  );
}
