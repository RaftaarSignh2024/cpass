"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getLocalStorageJson, setLocalStorageJson } from "@/lib/storage";

type ChannelConfig = {
  whatsapp: {
    businessNumber: string;
    phoneNumberId: string;
    businessAccountId: string;
    accessToken: string;
    webhookUrl: string;
    webhookVerifyToken: string;
  };
  sms: { provider: string; apiKey: string; senderId: string };
  email: { smtpHost: string; smtpUser: string; smtpPass: string; fromEmail: string };
  rcs: { provider: string; apiKey: string; agentId: string; webhookUrl: string };
  ivr: { provider: string; apiKey: string; callerId: string };
};

const STORAGE_KEY = "cpass_channel_config_v1";

const DEFAULTS: ChannelConfig = {
  whatsapp: {
    businessNumber: "",
    phoneNumberId: "",
    businessAccountId: "",
    accessToken: "",
    webhookUrl: "",
    webhookVerifyToken: "",
  },
  sms: { provider: "DemoSMS", apiKey: "", senderId: "" },
  email: { smtpHost: "", smtpUser: "", smtpPass: "", fromEmail: "" },
  rcs: { provider: "DemoRCS", apiKey: "", agentId: "", webhookUrl: "" },
  ivr: { provider: "DemoIVR", apiKey: "", callerId: "" },
};

export default function DashboardChannelsPage() {
  const [config, setConfig] = useState<ChannelConfig>(() => {
    const stored = getLocalStorageJson<ChannelConfig>(STORAGE_KEY);
    if (!stored) return DEFAULTS;
    return {
      ...DEFAULTS,
      ...stored,
      whatsapp: { ...DEFAULTS.whatsapp, ...(stored.whatsapp ?? {}) },
      sms: { ...DEFAULTS.sms, ...(stored.sms ?? {}) },
      email: { ...DEFAULTS.email, ...(stored.email ?? {}) },
      rcs: { ...DEFAULTS.rcs, ...(stored.rcs ?? {}) },
      ivr: { ...DEFAULTS.ivr, ...(stored.ivr ?? {}) },
    };
  });
  const [saved, setSaved] = useState(false);

  function save() {
    setLocalStorageJson(STORAGE_KEY, config);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Channel Configuration</h1>
        <p className="text-sm text-zinc-600">
          Configure providers for WhatsApp, SMS, Email SMTP, RCS, and IVR. Stored locally for prototype.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button type="button" variant="primary" onClick={save}>
          Save configuration
        </Button>
        {saved ? <div className="text-sm text-emerald-600">Saved</div> : null}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <div className="text-base font-semibold text-zinc-900">WhatsApp API</div>
          <div className="mt-4 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">WABA ID</div>
                <Input
                  value={config.whatsapp.businessAccountId}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, whatsapp: { ...p.whatsapp, businessAccountId: e.target.value } }))
                  }
                  placeholder="WhatsApp Business Account ID"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">Phone Number ID</div>
                <Input
                  value={config.whatsapp.phoneNumberId}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, whatsapp: { ...p.whatsapp, phoneNumberId: e.target.value } }))
                  }
                  placeholder="Phone Number ID"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Business number</div>
              <Input
                value={config.whatsapp.businessNumber}
                onChange={(e) => setConfig((p) => ({ ...p, whatsapp: { ...p.whatsapp, businessNumber: e.target.value } }))}
                placeholder="+91 9xxxx xxxxx"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Access token</div>
              <Input
                value={config.whatsapp.accessToken}
                onChange={(e) => setConfig((p) => ({ ...p, whatsapp: { ...p.whatsapp, accessToken: e.target.value } }))}
                placeholder="••••••••"
                type="password"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Webhook URL</div>
              <Input
                value={config.whatsapp.webhookUrl}
                onChange={(e) => setConfig((p) => ({ ...p, whatsapp: { ...p.whatsapp, webhookUrl: e.target.value } }))}
                placeholder="https://example.com/webhooks/whatsapp"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Webhook verify token</div>
              <Input
                value={config.whatsapp.webhookVerifyToken}
                onChange={(e) =>
                  setConfig((p) => ({ ...p, whatsapp: { ...p.whatsapp, webhookVerifyToken: e.target.value } }))
                }
                placeholder="verify-token"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-base font-semibold text-zinc-900">SMS API</div>
          <div className="mt-4 grid gap-4">
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Provider</div>
              <Input
                value={config.sms.provider}
                onChange={(e) => setConfig((p) => ({ ...p, sms: { ...p.sms, provider: e.target.value } }))}
                placeholder="Your provider"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">API key</div>
              <Input
                value={config.sms.apiKey}
                onChange={(e) => setConfig((p) => ({ ...p, sms: { ...p.sms, apiKey: e.target.value } }))}
                placeholder="••••••••"
                type="password"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Sender ID</div>
              <Input
                value={config.sms.senderId}
                onChange={(e) => setConfig((p) => ({ ...p, sms: { ...p.sms, senderId: e.target.value } }))}
                placeholder="CPASS"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-base font-semibold text-zinc-900">Email SMTP</div>
          <div className="mt-4 grid gap-4">
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">SMTP host</div>
              <Input
                value={config.email.smtpHost}
                onChange={(e) => setConfig((p) => ({ ...p, email: { ...p.email, smtpHost: e.target.value } }))}
                placeholder="smtp.example.com"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">SMTP user</div>
                <Input
                  value={config.email.smtpUser}
                  onChange={(e) => setConfig((p) => ({ ...p, email: { ...p.email, smtpUser: e.target.value } }))}
                  placeholder="user"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">SMTP password</div>
                <Input
                  value={config.email.smtpPass}
                  onChange={(e) => setConfig((p) => ({ ...p, email: { ...p.email, smtpPass: e.target.value } }))}
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">From email</div>
              <Input
                value={config.email.fromEmail}
                onChange={(e) => setConfig((p) => ({ ...p, email: { ...p.email, fromEmail: e.target.value } }))}
                placeholder="noreply@company.com"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-base font-semibold text-zinc-900">RCS API</div>
          <div className="mt-4 grid gap-4">
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Provider</div>
              <Input
                value={config.rcs.provider}
                onChange={(e) => setConfig((p) => ({ ...p, rcs: { ...p.rcs, provider: e.target.value } }))}
                placeholder="Your provider"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">API key</div>
              <Input
                value={config.rcs.apiKey}
                onChange={(e) => setConfig((p) => ({ ...p, rcs: { ...p.rcs, apiKey: e.target.value } }))}
                placeholder="••••••••"
                type="password"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Agent ID</div>
              <Input
                value={config.rcs.agentId}
                onChange={(e) => setConfig((p) => ({ ...p, rcs: { ...p.rcs, agentId: e.target.value } }))}
                placeholder="rcs-agent-id"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Webhook URL</div>
              <Input
                value={config.rcs.webhookUrl}
                onChange={(e) => setConfig((p) => ({ ...p, rcs: { ...p.rcs, webhookUrl: e.target.value } }))}
                placeholder="https://example.com/webhooks/rcs"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-base font-semibold text-zinc-900">IVR / Call API</div>
          <div className="mt-4 grid gap-4">
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Provider</div>
              <Input
                value={config.ivr.provider}
                onChange={(e) => setConfig((p) => ({ ...p, ivr: { ...p.ivr, provider: e.target.value } }))}
                placeholder="Your provider"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">API key</div>
              <Input
                value={config.ivr.apiKey}
                onChange={(e) => setConfig((p) => ({ ...p, ivr: { ...p.ivr, apiKey: e.target.value } }))}
                placeholder="••••••••"
                type="password"
              />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Caller ID</div>
              <Input
                value={config.ivr.callerId}
                onChange={(e) => setConfig((p) => ({ ...p, ivr: { ...p.ivr, callerId: e.target.value } }))}
                placeholder="+91 9xxxx xxxxx"
              />
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
