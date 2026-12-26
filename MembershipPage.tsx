import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  Copy,
  CreditCard,
  PhoneCall,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PLANS } from '../data/mockData';
import { MobileAppShell } from '../components/MobileAppShell';
import { ThemeToggle } from '../components/ThemeToggle';

export function MembershipPage() {
  const { navigate, submitTransferSlip, showToast, user, updateUser } = useApp();

  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'pro' | 'premium'>(user.selectedPlan);
  const [payMethod, setPayMethod] = useState<'bank' | 'card'>('bank');
  const [slipFile, setSlipFile] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const activePlan = PLANS.find((p) => p.id === selectedPlan) ?? PLANS[1];

  const handleCopyAcc = async () => {
    try {
      await navigator.clipboard.writeText('8011661999');
    } catch {
      // Fallback ignored
    }
    setCopied(true);
    showToast('Account number 8011661999 copied', 'gold');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSlipUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSlipFile(file.name);
    submitTransferSlip(`${activePlan.name} (Launch 50% OFF)`, activePlan.price, file.name);
    updateUser({ selectedPlan: activePlan.id, activeMembership: `${activePlan.name} (Pending Review)` });
  };

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-4 animate-fade-up">
        <header className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('profile')}
              aria-label="Back to profile"
              className="glass-tier-2 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Membership
            </h1>
          </div>
          <ThemeToggle compact />
        </header>

        {/* Launch Banner */}
        <div className="pill-gold rounded-3xl p-4 flex items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Launch Celebration · 50% OFF</span>
            </div>
            <div className="font-serif text-xl font-semibold mt-0.5">
              Thoughtful plans for serious connections
            </div>
          </div>
        </div>

        {/* Selectable Plan Cards */}
        <section className="flex flex-col gap-2.5">
          {PLANS.map((plan) => {
            const active = selectedPlan === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                className={`glass-tier-1 rounded-3xl p-4 text-left flex flex-col gap-2 cursor-pointer transition ${
                  active ? 'ring-2 ring-[#2F5240] dark:ring-[#CFE0D2]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                        {plan.name}
                      </h2>
                      {plan.popular && (
                        <span className="pill-sage rounded-full px-2 py-0.5 text-[10px] font-semibold">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">{plan.tagline}</p>
                  </div>
                  <div className="text-right tabular-nums shrink-0">
                    <div className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      Rs {plan.price.toLocaleString()}
                    </div>
                    <div className="text-[11px] line-through text-[#5E524C]/70 dark:text-[#C7BDB7]/60">
                      Rs {plan.originalPrice.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#5E524C] dark:text-[#C7BDB7] pt-1">
                  {plan.features.map((f) => (
                    <span key={f} className="inline-flex items-center gap-1">
                      <Check className="h-3 w-3 text-[#2F5240] dark:text-[#CFE0D2]" />
                      <span>{f}</span>
                    </span>
                  ))}
                </div>
              </button>
            );
          })}

          {/* Message Renewal Add-on */}
          <div className="glass-tier-2 rounded-2xl px-4 py-3 flex items-center justify-between text-xs">
            <span className="font-medium text-[#1E1917] dark:text-[#F7F3EE]">Message Renewal Add-on</span>
            <span className="pill-porondam rounded-full px-3 py-1 font-semibold tabular-nums">
              LKR 200 · 20 msgs
            </span>
          </div>
        </section>

        {/* Payment Method Switcher */}
        <section className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3.5">
          <div className="grid grid-cols-2 gap-1 rounded-full bg-[#EFE3D3]/60 dark:bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setPayMethod('bank')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold cursor-pointer ${
                payMethod === 'bank' ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Bank Transfer</span>
            </button>
            <button
              type="button"
              onClick={() => setPayMethod('card')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold cursor-pointer ${
                payMethod === 'card' ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Bank Cards</span>
            </button>
          </div>

          {payMethod === 'bank' ? (
            <div className="flex flex-col gap-3">
              <div className="glass-tier-2 rounded-2xl p-3.5 text-xs space-y-1.5">
                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                  Commercial Bank · Direct Transfer
                </div>
                <div className="text-[#5E524C] dark:text-[#C7BDB7]">Hitch Matchmaking Pvt.Ltd</div>
                <div className="text-[#5E524C] dark:text-[#C7BDB7]">D.M.M.C.Dissanayaka</div>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold text-sm text-[#1E1917] dark:text-[#F7F3EE] tabular-nums">
                    Acc: 8011661999
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAcc}
                    className="pill-sage inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? 'Copied' : 'Copy Acc'}</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>
                  {slipFile ? 'Upload Another Slip' : `Upload Slip · Rs ${activePlan.price.toLocaleString()}`}
                </span>
              </button>
              <input ref={fileRef} type="file" accept="image/*,.pdf" onChange={handleSlipUpload} className="hidden" />

              {slipFile && (
                <div className="pill-sage rounded-2xl px-3.5 py-2.5 text-xs">
                  <strong>{slipFile}</strong> sent to Admin Payments queue for verification!
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="glass-tier-2 rounded-2xl p-4 text-xs text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed">
                Visa and Mastercard checkout is supported for instant plan renewal. For zero gateway fees, use Commercial Bank direct transfer.
              </div>
              <button
                type="button"
                onClick={() => {
                  submitTransferSlip(`${activePlan.name} (Card Checkout)`, activePlan.price, 'card_auth_demo.receipt');
                }}
                className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer"
              >
                Pay Rs {activePlan.price.toLocaleString()} via Card
              </button>
            </div>
          )}
        </section>

        {/* Recent Invoice & WhatsApp */}
        <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-2.5 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE]">Recent Invoice · #HT-2026-08</div>
              <div className="text-[#5E524C] dark:text-[#C7BDB7]">Pro Plan · Verified Aug 04, 2026</div>
            </div>
            <span className="pill-sage rounded-full px-2.5 py-0.5 font-semibold tabular-nums">Rs 900</span>
          </div>
          <div className="pt-2 border-t border-[#D9CFC6]/60 dark:border-white/10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#5E524C] dark:text-[#C7BDB7]">
              <PhoneCall className="h-3.5 w-3.5" />
              <span>WhatsApp Plan Inquiries</span>
            </span>
            <span className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] tabular-nums">076 654 7997</span>
          </div>
        </section>
      </div>
    </MobileAppShell>
  );
}
