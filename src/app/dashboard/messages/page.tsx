"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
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

type CustomerUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  active: boolean;
  createdAt: string;
};

type OutboxMessage = {
  id: string;
  createdAt: string;
  channel: Channel;
  messageType: MessageType;
  templateId: string;
  templateName: string;
  templateType: TemplateType;
  mediaUrl?: string;
  recipientMode: "all" | "custom";
  recipientIds: string[];
  status: "queued";
};

const USERS_KEY = "cpass_customer_users_v1";
const TEMPLATES_KEY = "cpass_templates_v1";
const OUTBOX_KEY = "cpass_outbox_v1";
const selectClassName =
  "h-11 w-full appearance-none rounded-xl bg-white px-4 text-sm text-zinc-900 ring-1 ring-zinc-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-600/25 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-600";

function nowIso() {
  return new Date().toISOString();
}

export default function DashboardMessagesPage() {
  const [users, setUsers] = useState<CustomerUser[]>(() => getLocalStorageJson<CustomerUser[]>(USERS_KEY) ?? []);
  const [templates, setTemplates] = useState<MessageTemplate[]>(() => getLocalStorageJson<MessageTemplate[]>(TEMPLATES_KEY) ?? []);
  const [outbox, setOutbox] = useState<OutboxMessage[]>(() => getLocalStorageJson<OutboxMessage[]>(OUTBOX_KEY) ?? []);

  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [messageType, setMessageType] = useState<MessageType>("transactional");
  const [templateId, setTemplateId] = useState<string>("");
  const [recipientMode, setRecipientMode] = useState<"all" | "custom">("all");
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [overrideMediaUrl, setOverrideMediaUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handleStorage = () => {
      setUsers(getLocalStorageJson<CustomerUser[]>(USERS_KEY) ?? []);
      setTemplates(getLocalStorageJson<MessageTemplate[]>(TEMPLATES_KEY) ?? []);
      setOutbox(getLocalStorageJson<OutboxMessage[]>(OUTBOX_KEY) ?? []);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const activeUsers = useMemo(() => users.filter((u) => u.active), [users]);

  const availableTemplates = useMemo(() => {
    return templates
      .filter((t) => t.channel === channel)
      .filter((t) => (messageType ? t.messageType === messageType : true))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [templates, channel, messageType]);

  const effectiveTemplateId = useMemo(() => {
    if (availableTemplates.some((t) => t.id === templateId)) return templateId;
    return availableTemplates[0]?.id ?? "";
  }, [availableTemplates, templateId]);

  const selectedTemplate = useMemo(
    () => availableTemplates.find((t) => t.id === effectiveTemplateId) ?? null,
    [availableTemplates, effectiveTemplateId],
  );

  const activeUserIdSet = useMemo(() => new Set(activeUsers.map((u) => u.id)), [activeUsers]);
  const selectedActiveUserIds = useMemo(
    () => selectedUserIds.filter((id) => activeUserIdSet.has(id)),
    [selectedUserIds, activeUserIdSet],
  );

  function persistOutbox(next: OutboxMessage[]) {
    setOutbox(next);
    setLocalStorageJson(OUTBOX_KEY, next);
  }

  function toggleSelected(id: string) {
    setSelectedUserIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function send() {
    if (!selectedTemplate) {
      setError("Select a template.");
      return;
    }

    const recipients = recipientMode === "all" ? activeUsers.map((u) => u.id) : selectedActiveUserIds;
    if (!recipients.length) {
      setError(recipientMode === "all" ? "No active users found." : "Select at least one user.");
      return;
    }

    const mediaUrl = (overrideMediaUrl || selectedTemplate.mediaUrl || "").trim();
    if (selectedTemplate.templateType === "media" && !mediaUrl) {
      setError("Media template requires a media URL.");
      return;
    }

    setError(null);
    const msg: OutboxMessage = {
      id: `msg_${crypto.randomUUID().slice(0, 8)}`,
      createdAt: nowIso(),
      channel,
      messageType,
      templateId: selectedTemplate.id,
      templateName: selectedTemplate.name,
      templateType: selectedTemplate.templateType,
      mediaUrl: selectedTemplate.templateType === "media" ? mediaUrl : undefined,
      recipientMode,
      recipientIds: recipients,
      status: "queued",
    };
    persistOutbox([msg, ...outbox]);
    setSent(true);
    setTimeout(() => setSent(false), 1200);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Send Messages</h1>
        <p className="text-sm text-zinc-600">Prototype send flow: select channel, template, media, and recipients.</p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className="text-base font-semibold text-zinc-900">Compose</div>
            <div className="text-sm text-zinc-600">Messages are queued locally (no real delivery).</div>
          </div>
          <div className="flex items-center gap-3">
            {sent ? <div className="text-sm text-emerald-600">Queued</div> : null}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Channel</div>
              <select
                className={selectClassName}
                value={channel}
                onChange={(e) => setChannel(e.target.value as Channel)}
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="sms">SMS</option>
                <option value="email">Email</option>
                <option value="rcs">RCS</option>
              </select>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Type</div>
              <select
                className={selectClassName}
                value={messageType}
                onChange={(e) => setMessageType(e.target.value as MessageType)}
              >
                <option value="transactional">Transactional</option>
                <option value="promotional">Promotional</option>
              </select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <div className="text-xs font-medium text-zinc-700">Template</div>
              <select
                className={selectClassName}
                value={effectiveTemplateId}
                onChange={(e) => setTemplateId(e.target.value)}
              >
                {availableTemplates.length ? (
                  availableTemplates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))
                ) : (
                  <option value="">No templates found</option>
                )}
              </select>
              <div className="text-xs text-zinc-500">
                {availableTemplates.length ? "Templates are filtered by channel and type." : "Create templates first to send messages."}
              </div>
            </div>

            {selectedTemplate?.templateType === "media" ? (
              <div className="space-y-2 sm:col-span-2">
                <div className="text-xs font-medium text-zinc-700">Media</div>
                <Input
                  value={overrideMediaUrl}
                  onChange={(e) => setOverrideMediaUrl(e.target.value)}
                  placeholder={selectedTemplate.mediaUrl ? "Override media URL (optional)" : "Media URL"}
                />
              </div>
            ) : null}

            <div className="space-y-2 sm:col-span-2">
              <div className="text-xs font-medium text-zinc-700">Recipients</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRecipientMode("all")}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm ring-1 transition",
                    recipientMode === "all"
                      ? "bg-indigo-600 text-white ring-indigo-600/15"
                      : "bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50",
                  )}
                >
                  All users
                </button>
                <button
                  type="button"
                  onClick={() => setRecipientMode("custom")}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm ring-1 transition",
                    recipientMode === "custom"
                      ? "bg-indigo-600 text-white ring-indigo-600/15"
                      : "bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50",
                  )}
                >
                  Custom
                </button>
              </div>
              <div className="text-xs text-zinc-500">
                {recipientMode === "all"
                  ? `${activeUsers.length} active users`
                  : `${selectedActiveUserIds.length} selected • ${activeUsers.length} active users`}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200">
              <div className="text-sm font-semibold text-zinc-900">Preview</div>
              <div className="mt-2 text-xs text-zinc-500">
                {selectedTemplate ? `${selectedTemplate.channel.toUpperCase()} • ${selectedTemplate.messageType} • ${selectedTemplate.templateType}` : "Select a template"}
              </div>
              {selectedTemplate?.channel === "email" ? (
                <div className="mt-4 space-y-2">
                  <div className="text-xs font-medium text-zinc-700">Subject</div>
                  <div className="rounded-xl bg-white px-4 py-3 text-sm text-zinc-900 ring-1 ring-zinc-200">
                    {selectedTemplate.subject || "—"}
                  </div>
                </div>
              ) : null}
              <div className="mt-4 space-y-2">
                <div className="text-xs font-medium text-zinc-700">Message</div>
                <div className="whitespace-pre-wrap rounded-xl bg-white px-4 py-3 text-sm text-zinc-900 ring-1 ring-zinc-200">
                  {selectedTemplate?.body || "—"}
                </div>
              </div>
              {selectedTemplate?.templateType === "media" ? (
                <div className="mt-4 space-y-2">
                  <div className="text-xs font-medium text-zinc-700">Media URL</div>
                  <div className="truncate rounded-xl bg-white px-4 py-3 text-sm text-zinc-900 ring-1 ring-zinc-200">
                    {(overrideMediaUrl || selectedTemplate.mediaUrl) ?? "—"}
                  </div>
                </div>
              ) : null}
            </div>

            {recipientMode === "custom" ? (
              <div className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-zinc-900">Select users</div>
                  <button type="button" className="text-xs text-zinc-500 hover:text-zinc-900" onClick={() => setSelectedUserIds([])}>
                    Clear
                  </button>
                </div>
                <div className="mt-4 grid gap-2">
                  {activeUsers.map((u) => (
                    <label key={u.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3 ring-1 ring-zinc-200">
                      <div>
                        <div className="text-sm font-medium text-zinc-900">{u.name}</div>
                        <div className="text-xs text-zinc-500">{u.email}</div>
                      </div>
                      <input type="checkbox" checked={selectedUserIds.includes(u.id)} onChange={() => toggleSelected(u.id)} className="h-4 w-4 accent-indigo-600" />
                    </label>
                  ))}
                  {!activeUsers.length ? <div className="text-sm text-zinc-600">No active users. Add users in Users page.</div> : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {error ? <div className="mt-4 text-sm text-rose-600">{error}</div> : null}

        <div className="mt-5">
          <Button type="button" variant="primary" onClick={send} disabled={!selectedTemplate}>
            Send
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-zinc-900">Outbox</div>
            <div className="text-sm text-zinc-600">{outbox.length ? `${outbox.length} queued` : "No messages queued."}</div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-zinc-200/80">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse">
              <thead className="bg-zinc-50">
                <tr className="text-left text-xs font-medium text-zinc-500">
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Channel</th>
                  <th className="px-4 py-3">Template</th>
                  <th className="px-4 py-3">Recipients</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {outbox.slice(0, 15).map((m) => (
                  <tr key={m.id} className="border-t border-zinc-200/80 hover:bg-zinc-50">
                    <td className="px-4 py-4 text-sm text-zinc-700">{new Date(m.createdAt).toLocaleString("en-IN")}</td>
                    <td className="px-4 py-4">
                      <div className="text-sm font-medium text-zinc-900">{m.channel.toUpperCase()}</div>
                      <div className="text-xs text-zinc-500">{m.messageType}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm font-medium text-zinc-900">{m.templateName}</div>
                      <div className="text-xs text-zinc-500">{m.templateType}</div>
                    </td>
                    <td className="px-4 py-4 text-sm text-zinc-700">
                      {m.recipientMode === "all" ? `All (${m.recipientIds.length})` : `Custom (${m.recipientIds.length})`}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200">
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {!outbox.length ? (
                  <tr className="border-t border-zinc-200/80">
                    <td className="px-4 py-6 text-sm text-zinc-600" colSpan={5}>
                      Send a message to see it appear here.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </main>
  );
}
