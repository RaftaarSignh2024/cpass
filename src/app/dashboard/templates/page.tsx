"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { getLocalStorageJson, setLocalStorageJson } from "@/lib/storage";

type Channel = "whatsapp" | "sms" | "email" | "rcs";
type MessageType = "transactional" | "promotional";
type TemplateType = "text" | "media";

type MessageTemplate = {
  id: string;
  name: string;
  channel: Channel;
  messageType: MessageType;
  templateType: TemplateType;
  subject?: string;
  body: string;
  mediaUrl?: string;
  updatedAt: string;
  createdAt: string;
};

const STORAGE_KEY = "cpass_templates_v1";
const selectClassName =
  "h-11 w-full appearance-none rounded-xl bg-white px-4 text-sm text-zinc-900 ring-1 ring-zinc-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-600/25 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-600";
const textareaClassName =
  "min-h-40 w-full resize-none rounded-xl bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 ring-1 ring-zinc-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-600/25 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-600 disabled:placeholder:text-zinc-400/80";

function nowIso() {
  return new Date().toISOString();
}

export default function DashboardTemplatesPage() {
  const [templates, setTemplates] = useState<MessageTemplate[]>(() => getLocalStorageJson<MessageTemplate[]>(STORAGE_KEY) ?? []);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [draft, setDraft] = useState<Pick<MessageTemplate, "name" | "channel" | "messageType" | "templateType" | "subject" | "body" | "mediaUrl">>({
    name: "",
    channel: "whatsapp",
    messageType: "transactional",
    templateType: "text",
    subject: "",
    body: "",
    mediaUrl: "",
  });

  const sorted = useMemo(() => {
    return [...templates].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [templates]);

  function persist(next: MessageTemplate[]) {
    setTemplates(next);
    setLocalStorageJson(STORAGE_KEY, next);
    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  }

  function createTemplate() {
    const name = draft.name.trim();
    const subject = (draft.subject ?? "").trim();
    const body = draft.body.trim();
    const mediaUrl = (draft.mediaUrl ?? "").trim();

    if (!name) {
      setError("Enter a template name.");
      return;
    }
    if (!body) {
      setError("Enter message content.");
      return;
    }
    if (draft.channel === "email" && !subject) {
      setError("Email templates require a subject.");
      return;
    }
    if (draft.templateType === "media" && !mediaUrl) {
      setError("Media templates require a media URL.");
      return;
    }

    setError(null);
    const ts = nowIso();
    const next: MessageTemplate = {
      id: `tpl_${crypto.randomUUID().slice(0, 8)}`,
      name,
      channel: draft.channel,
      messageType: draft.messageType,
      templateType: draft.templateType,
      subject: draft.channel === "email" ? subject : undefined,
      body,
      mediaUrl: draft.templateType === "media" ? mediaUrl : undefined,
      createdAt: ts,
      updatedAt: ts,
    };
    persist([next, ...templates]);
    setDraft({
      name: "",
      channel: draft.channel,
      messageType: draft.messageType,
      templateType: "text",
      subject: "",
      body: "",
      mediaUrl: "",
    });
  }

  function update(id: string, patch: Partial<MessageTemplate>) {
    const ts = nowIso();
    persist(templates.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: ts } : t)));
  }

  function remove(id: string) {
    persist(templates.filter((t) => t.id !== id));
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Templates</h1>
        <p className="text-sm text-zinc-600">Create Email, SMS, WhatsApp, and RCS message templates (prototype only).</p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className="text-base font-semibold text-zinc-900">Create template</div>
            <div className="text-sm text-zinc-600">Reuse templates while sending messages.</div>
          </div>
          <div className="flex items-center gap-3">
            {saved ? <div className="text-sm text-emerald-600">Saved</div> : null}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <div className="text-xs font-medium text-zinc-700">Template name</div>
              <Input value={draft.name} onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))} placeholder="Order update (WhatsApp)" />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Channel</div>
              <select
                className={selectClassName}
                value={draft.channel}
                onChange={(e) => setDraft((p) => ({ ...p, channel: e.target.value as Channel }))}
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="sms">SMS</option>
                <option value="email">Email</option>
                <option value="rcs">RCS</option>
              </select>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Message type</div>
              <select
                className={selectClassName}
                value={draft.messageType}
                onChange={(e) => setDraft((p) => ({ ...p, messageType: e.target.value as MessageType }))}
              >
                <option value="transactional">Transactional</option>
                <option value="promotional">Promotional</option>
              </select>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Template type</div>
              <select
                className={selectClassName}
                value={draft.templateType}
                onChange={(e) => setDraft((p) => ({ ...p, templateType: e.target.value as TemplateType }))}
              >
                <option value="text">Text</option>
                <option value="media">Media</option>
              </select>
            </div>
            {draft.channel === "email" ? (
              <div className="space-y-2 sm:col-span-2">
                <div className="text-xs font-medium text-zinc-700">Subject</div>
                <Input value={draft.subject ?? ""} onChange={(e) => setDraft((p) => ({ ...p, subject: e.target.value }))} placeholder="Subject line" />
              </div>
            ) : null}
            {draft.templateType === "media" ? (
              <div className="space-y-2 sm:col-span-2">
                <div className="text-xs font-medium text-zinc-700">Media URL</div>
                <Input value={draft.mediaUrl ?? ""} onChange={(e) => setDraft((p) => ({ ...p, mediaUrl: e.target.value }))} placeholder="https://…" />
              </div>
            ) : null}
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Content</div>
            <textarea
              className={textareaClassName}
              value={draft.body}
              onChange={(e) => setDraft((p) => ({ ...p, body: e.target.value }))}
              placeholder="Write message body…"
            />
          </div>
        </div>

        {error ? <div className="mt-4 text-sm text-rose-600">{error}</div> : null}

        <div className="mt-5">
          <Button type="button" variant="primary" onClick={createTemplate}>
            Create template
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-zinc-900">Existing templates</div>
            <div className="text-sm text-zinc-600">{sorted.length ? `${sorted.length} total` : "No templates yet."}</div>
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          {sorted.map((t) => (
            <div key={t.id} className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="text-base font-semibold text-zinc-900">{t.name}</div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200">
                      {t.channel.toUpperCase()}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200">
                      {t.messageType}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200">
                      {t.templateType}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-500">{t.id}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button type="button" variant="ghost" size="sm" onClick={() => remove(t.id)}>
                    Delete
                  </Button>
                </div>
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <div className="text-xs font-medium text-zinc-700">Name</div>
                    <Input value={t.name} onChange={(e) => update(t.id, { name: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-zinc-700">Channel</div>
                    <select
                      className={selectClassName}
                      value={t.channel}
                      onChange={(e) => update(t.id, { channel: e.target.value as Channel })}
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="sms">SMS</option>
                      <option value="email">Email</option>
                      <option value="rcs">RCS</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-zinc-700">Message type</div>
                    <select
                      className={selectClassName}
                      value={t.messageType}
                      onChange={(e) => update(t.id, { messageType: e.target.value as MessageType })}
                    >
                      <option value="transactional">Transactional</option>
                      <option value="promotional">Promotional</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-zinc-700">Template type</div>
                    <select
                      className={selectClassName}
                      value={t.templateType}
                      onChange={(e) => update(t.id, { templateType: e.target.value as TemplateType })}
                    >
                      <option value="text">Text</option>
                      <option value="media">Media</option>
                    </select>
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <div className="text-xs font-medium text-zinc-700">Subject</div>
                    <Input
                      value={t.subject ?? ""}
                      onChange={(e) => update(t.id, { subject: e.target.value })}
                      disabled={t.channel !== "email"}
                      className={cn(t.channel !== "email" ? "bg-zinc-100 text-zinc-500" : "")}
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <div className="text-xs font-medium text-zinc-700">Media URL</div>
                    <Input
                      value={t.mediaUrl ?? ""}
                      onChange={(e) => update(t.id, { mediaUrl: e.target.value })}
                      disabled={t.templateType !== "media"}
                      className={cn(t.templateType !== "media" ? "bg-zinc-100 text-zinc-500" : "")}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-medium text-zinc-700">Content</div>
                  <textarea
                    className={textareaClassName}
                    value={t.body}
                    onChange={(e) => update(t.id, { body: e.target.value })}
                  />
                </div>
              </div>
            </div>
          ))}
          {!sorted.length ? <div className="text-sm text-zinc-600">Create templates to speed up sending messages.</div> : null}
        </div>
      </Card>
    </main>
  );
}
