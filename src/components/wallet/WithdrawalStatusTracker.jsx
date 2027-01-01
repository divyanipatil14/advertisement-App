import React from 'react';
import { Clock, ShieldCheck, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function WithdrawalStatusTracker() {
  const { t, adminWithdrawals } = useApp();
  const up = t.upgrade;

  const latest = adminWithdrawals[0];
  if (!latest) return null;

  const activeStep =
    latest.status === 'Approved' ? 2 : latest.status === 'On Hold' ? 1 : 0;

  const steps = [
    { label: up.stepPending, icon: Clock },
    { label: up.stepVerified, icon: ShieldCheck },
    { label: up.stepPaid, icon: CheckCircle2 },
  ];

  const statusLabel =
    latest.status === 'Approved'
      ? up.stepPaid
      : latest.status === 'On Hold'
        ? up.stepVerified
        : up.stepPending;

  return (
    <section className="px-4 lg:px-0 mt-5">
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-navy flex items-center gap-1.5">
              <ArrowUpRight className="w-4 h-4 text-brand" />
              {up.withdrawalTrackerTitle}
            </h3>
            <p className="text-[11px] font-medium text-slate-500 mt-0.5">
              {latest.id} • {latest.method} ({latest.destination}) •{' '}
              <strong className="text-navy tabular-nums">₹{latest.amount.toFixed(2)}</strong>
            </p>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-[10.5px] font-extrabold ${
              activeStep === 2
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : activeStep === 1
                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                  : 'bg-brand-soft text-brand border border-brand/20'
            }`}
          >
            {statusLabel}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 relative">
          {steps.map(({ label, icon: Icon }, idx) => {
            const done = idx <= activeStep;
            return (
              <div key={label} className="flex flex-col items-center text-center relative">
                {idx < 2 && (
                  <div
                    className={`hidden sm:block absolute top-4 left-1/2 w-full h-1 -z-0 ${
                      idx < activeStep ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}
                  />
                )}
                <div
                  className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center border-2 transition ${
                    done
                      ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[11px] font-extrabold mt-1.5 ${
                    done ? 'text-navy' : 'text-slate-400'
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
