import type { ChannelKey, Plan } from "@/lib/budget";
import { DEFAULT_PLANS } from "@/lib/budget";

export type Role = "admin" | "user";

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: Role;
  planId: string;
  planExpiresAt: string;
};

export type ChannelRecord = {
  key: ChannelKey;
  label: string;
  enabled: boolean;
};

export type UsageRecord = Record<ChannelKey, number>;

type Store = {
  plans: Plan[];
  users: UserRecord[];
  channels: ChannelRecord[];
  revenueRupees: number;
  usageToday: UsageRecord;
};

declare global {
  var __CPASS_STORE__: Store | undefined;
}

function seedStore(): Store {
  const users: UserRecord[] = [
    {
      id: "u_1001",
      name: "Meera Iyer",
      email: "meera@demo.com",
      role: "user",
      planId: "growth",
      planExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 26).toISOString(),
    },
    {
      id: "u_1002",
      name: "Aarav Shah",
      email: "aarav@demo.com",
      role: "user",
      planId: "starter",
      planExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
    },
    {
      id: "a_0001",
      name: "Admin",
      email: "admin@demo.com",
      role: "admin",
      planId: "scale",
      planExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365).toISOString(),
    },
  ];

  const channels: ChannelRecord[] = [
    { key: "whatsapp", label: "WhatsApp", enabled: true },
    { key: "sms", label: "SMS", enabled: true },
    { key: "email", label: "Email", enabled: true },
    { key: "rcs", label: "RCS", enabled: true },
    { key: "ivr", label: "Call / IVR", enabled: true },
  ];

  return {
    plans: DEFAULT_PLANS,
    users,
    channels,
    revenueRupees: 138900,
    usageToday: { whatsapp: 1240, sms: 6120, email: 42500, rcs: 980, ivr: 180 },
  };
}

export function getStore(): Store {
  if (!globalThis.__CPASS_STORE__) {
    globalThis.__CPASS_STORE__ = seedStore();
  }
  return globalThis.__CPASS_STORE__;
}

export function findUserByEmail(email: string) {
  const store = getStore();
  return store.users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export function getPlanById(planId: string) {
  const store = getStore();
  return store.plans.find((p) => p.id === planId) ?? null;
}

export function calculateRemainingForUser(user: UserRecord) {
  const plan = getPlanById(user.planId);
  if (!plan) return null;

  const used: UsageRecord = {
    whatsapp: Math.min(plan.limits.whatsapp, Math.floor(plan.limits.whatsapp * 0.28)),
    sms: Math.min(plan.limits.sms, Math.floor(plan.limits.sms * 0.41)),
    email: Math.min(plan.limits.email, Math.floor(plan.limits.email * 0.18)),
    rcs: Math.min(plan.limits.rcs, Math.floor(plan.limits.rcs * 0.22)),
    ivr: Math.min(plan.limits.ivr, Math.floor(plan.limits.ivr * 0.35)),
  };

  const remaining: UsageRecord = {
    whatsapp: Math.max(0, plan.limits.whatsapp - used.whatsapp),
    sms: Math.max(0, plan.limits.sms - used.sms),
    email: Math.max(0, plan.limits.email - used.email),
    rcs: Math.max(0, plan.limits.rcs - used.rcs),
    ivr: Math.max(0, plan.limits.ivr - used.ivr),
  };

  return { plan, used, remaining };
}
