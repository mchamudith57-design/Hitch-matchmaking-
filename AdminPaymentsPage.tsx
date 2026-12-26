import { useMemo, useState } from 'react';
import { Check, Copy, Download, Eye, FileText, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BankTransfer } from '../types';
import { AdminSidebar } from '../components/AdminSidebar';
import { ThemeToggle } from '../components/ThemeToggle';

export function AdminPaymentsPage() {
  const { transfers, updateTransferStatus, showToast } = useApp();

  const [selectedSlip, setSelectedSlip] = useState<BankTransfer | null>(null);
  const [csvOpen, setCsvOpen] = useState(false);
  const [copiedCsv, setCopiedCsv] = useState(false);

  const pendingCount = transfers.filter((t) => t.status === 'Pending').length;
  const approvedTotal = transfers
    .filter((t) => t.status === 'Approved')
    .reduce((sum, t) => sum + t.amountLkr, 0);
  const activePaidCount = transfers.filter((t) => t.status === 'Approved').length + 412;

  const csvContent = useMemo(() => {
    const header = 'Ref,Member,Email,Plan,Amount_LKR,Status,Submitted';
    const rows = transfers.map(
      (t) => `${t.ref},"${t.memberName}",${t.memberEmail},"${t.planName}",${t.amountLkr},${t.status},"${t.submittedAt}"`
    );
    return [header, ...rows].join('\n');
  }, [transfers]);

  const handleCopyCsv = async () => {
    try {
      await navigator.clipboard.writeText(csvContent);
    } catch {
      // ignore
    }
    setCopiedCsv(true);
    showToast('Ledger CSV copied to clipboard');
    setTimeout(() => setCopiedCsv(false), 2000);
  };

  return (
    <div className="min-h-screen w-full p-4 sm:p-6">
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6 animate-fade-up">
        <AdminSidebar activeSection="payments" />

        <main className="flex-1 min-w-0 flex flex-col gap-6">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                Payments &amp; Bank Slips
              </h1>
              <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                Commercial Bank Acc 8011661999 · Review uploaded member transfer slips.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setCsvOpen(true)}
                className="btn-obsidian inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export Ledger CSV</span>
              </button>
            </div>
          </header>

          {/* 3 KPI Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <article className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Confirmed This Month</span>
              <span className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] tabular-nums">
                Rs {(384000 + approvedTotal).toLocaleString()}
              </span>
            </article>
            <article className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Pending Transfers</span>
              <span className="font-serif text-4xl font-semibold text-[#8E4B62] dark:text-[#F1DCE2] tabular-nums">
                {pendingCount}
              </span>
            </article>
            <article className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Active Paid Members</span>
              <span className="font-serif text-4xl font-semibold text-[#2F5240] dark:text-[#CFE0D2] tabular-nums">
                {activePaidCount}
              </span>
            </article>
          </section>

          {/* Transfer Queue Table */}
          <section className="glass-tier-1 rounded-3xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#D9CFC6]/50 dark:border-white/10 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                Transfer Queue
              </h2>
              <span className="pill-gold rounded-full px-3 py-1 text-[11px] font-semibold tabular-nums">
                {transfers.length} records
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#D9CFC6]/50 dark:border-white/10 text-xs uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Reference</th>
                    <th className="px-5 py-3 font-semibold">Member</th>
                    <th className="px-5 py-3 font-semibold">Plan</th>
                    <th className="px-5 py-3 font-semibold">Amount</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Slip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9CFC6]/40 dark:divide-white/5">
                  {transfers.map((t) => (
                    <tr key={t.id} className="hover:bg-[#EFE3D3]/30 dark:hover:bg-white/5 transition">
                      <td className="px-5 py-4 font-semibold tabular-nums text-[#1E1917] dark:text-[#F7F3EE]">
                        {t.ref}
                        <div className="text-[11px] font-normal text-[#5E524C] dark:text-[#C7BDB7]">
                          {t.submittedAt}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE]">{t.memberName}</div>
                        <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">{t.memberEmail}</div>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#5E524C] dark:text-[#C7BDB7]">{t.planName}</td>
                      <td className="px-5 py-4 font-semibold tabular-nums text-[#1E1917] dark:text-[#F7F3EE]">
                        Rs {t.amountLkr.toLocaleString()}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            t.status === 'Approved'
                              ? 'pill-sage'
                              : t.status === 'Declined'
                                ? 'pill-porondam'
                                : 'pill-gold'
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedSlip(t)}
                          className="glass-tier-2 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Slip</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* View Slip Modal */}
      {selectedSlip && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlip(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
        >
          <div className="glass-tier-1 rounded-3xl p-6 max-w-md w-full relative animate-fade-up flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setSelectedSlip(null)}
              aria-label="Close slip modal"
              className="glass-tier-2 absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">
                Transfer Slip Review
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                {selectedSlip.ref}
              </h2>
            </div>

            <div className="glass-tier-2 rounded-2xl p-5 flex flex-col items-center text-center gap-2 border border-dashed border-[#D9CFC6] dark:border-white/15">
              <FileText className="h-8 w-8 text-[#2F5240] dark:text-[#CFE0D2]" />
              <div className="text-sm font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                {selectedSlip.slipName}
              </div>
              <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7] tabular-nums">
                Commercial Bank · Acc 8011661999 · Rs {selectedSlip.amountLkr.toLocaleString()}
              </div>
              <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                {selectedSlip.memberName} ({selectedSlip.planName})
              </div>
            </div>

            <div className="flex items-center gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  updateTransferStatus(selectedSlip.id, 'Declined');
                  setSelectedSlip(null);
                }}
                className="pill-porondam rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => {
                  updateTransferStatus(selectedSlip.id, 'Approved');
                  setSelectedSlip(null);
                }}
                className="btn-obsidian rounded-full px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                Approve &amp; Activate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export CSV Modal */}
      {csvOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCsvOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
        >
          <div className="glass-tier-1 rounded-3xl p-6 max-w-xl w-full relative animate-fade-up flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setCsvOpen(false)}
              aria-label="Close CSV modal"
              className="glass-tier-2 absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Ledger CSV Export
            </h2>
            <pre className="glass-tier-2 rounded-2xl p-4 text-[11px] overflow-x-auto text-[#1E1917] dark:text-[#F7F3EE] font-mono leading-relaxed">
              {csvContent}
            </pre>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={handleCopyCsv}
                className="btn-obsidian inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                {copiedCsv ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCsv ? 'Copied' : 'Copy CSV'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
