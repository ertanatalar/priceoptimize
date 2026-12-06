'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Settings2, ShieldCheck } from 'lucide-react';
import { LanguageSelector, useI18n } from '@/components/i18n-provider';
import { Button, buttonVariants } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { getSettingsCopy } from '@/lib/settings-copy';

type SettingsAccount = {
  organizationName: string;
  role: string;
  scope: 'organization' | 'client';
};

export function DashboardSettings({ account, userEmail, onAccessRequest }: {
  account?: SettingsAccount;
  userEmail: string;
  onAccessRequest: () => Promise<string>;
}) {
  const { t, locale } = useI18n();
  const copy = getSettingsCopy(locale);
  const [open, setOpen] = useState(false);
  const [requesting, setRequesting] = useState(false);
  const [requestMessage, setRequestMessage] = useState<string | null>(null);
  const requestVersion = useRef(0);
  const accountKey = account ? JSON.stringify([userEmail, account.organizationName, account.scope, account.role]) : '';
  useEffect(() => {
    requestVersion.current += 1;
    setRequestMessage(null);
    setRequesting(false);
    setOpen(false);
  }, [accountKey]);
  const role = account?.scope === 'client' ? t('Müşteri hesabı')
    : account && Object.hasOwn(copy.roles, account.role) ? copy.roles[account.role as keyof typeof copy.roles] : '—';

  return <>
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={open}
        disabled={!account}
        aria-haspopup="dialog"
        aria-expanded={Boolean(account) && open}
        onClick={() => setOpen(true)}
        className="h-10 text-slate-300 hover:bg-white/10 hover:text-white data-active:bg-white/10 data-active:text-white"
      >
        <Settings2 /><span>{t('Ayarlar')}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
    <Dialog open={Boolean(account) && open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t('Ayarlar')}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>
        {account && <div className="space-y-6 py-2">
          <dl className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <div><dt className="text-slate-500">{t('E-posta')}</dt><dd className="mt-1 break-all font-medium">{userEmail}</dd></div>
            <div><dt className="text-slate-500">{t('Kuruluş adı')}</dt><dd className="mt-1 break-words font-medium">{account.organizationName}</dd></div>
            <div><dt className="text-slate-500">{copy.role}</dt><dd className="mt-1 font-medium">{role}</dd></div>
          </dl>
          <section className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold">{t('Dil')}</h2><LanguageSelector />
          </section>
          <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-emerald-900"><ShieldCheck className="size-4" />{copy.visibility}</h2>
            <p className="mt-2 text-sm leading-6 text-emerald-900">{account.scope === 'organization' ? copy.organizationNotice : copy.clientNotice}</p>
          </section>
          <section className="space-y-3">
            <h2 className="text-sm font-semibold">{t('Gizlilik ve güvenlik')}</h2>
            <Button variant="outline" className="w-full" disabled={requesting} aria-busy={requesting} onClick={async () => {
              const version = ++requestVersion.current;
              setRequesting(true); setRequestMessage(null);
              try {
                const message = await onAccessRequest();
                if (version === requestVersion.current) setRequestMessage(message);
              }
              catch { if (version === requestVersion.current) setRequestMessage(t('Talep alınamadı.')); }
              finally { if (version === requestVersion.current) setRequesting(false); }
            }}>{t('Verilerime erişim talebi')}</Button>
            {requestMessage && <output role="status" className="block text-sm leading-6 text-slate-700">{requestMessage}</output>}
            <a href="/api/data-export" download className={buttonVariants({ variant: 'outline', className: 'w-full' })}><Download />{copy.download}</a>
            <a href="/privacy" className="inline-block text-sm text-emerald-800 underline underline-offset-4">{t('Gizlilik politikası')}</a>
          </section>
        </div>}
        <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>{t('Kapat')}</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  </>;
}
