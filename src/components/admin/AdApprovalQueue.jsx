import React, { useState } from 'react';
import { CheckCircle2, XCircle, MapPin, Clock, Megaphone } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdApprovalQueue({ items, onApprove, onReject }) {
  const { t } = useApp();
  const ap = t.adminPage.approvals;
  const [rejectingId, setRejectingId] = useState(null);
  const [reason, setReason] = useState('');

  const handleConfirmReject = (item) => {
    const finalReason = reason.trim() || 'Policy violation / incomplete offer details';
    onReject(item, finalReason);
    setRejectingId(null);
    setReason('');
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200/80 py-14 text-center">
        <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
        <p className="text-sm font-bold text-slate-600">{ap.empty}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden flex flex-col justify-between"
        >
          <div className="p-4 flex gap-3.5">
            {/* Creative Preview */}
            <div className="w-20 h-24 rounded-2xl overflow-hidden bg-navy shrink-0 border border-slate-200">
              <img src={item.image} alt={item.campaignName} className="w-full h-full object-cover" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-soft text-brand text-[10px] font-extrabold">
                  <Megaphone className="w-3 h-3" />
                  {item.adType}
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 inline-flex items-center gap-0.5 shrink-0">
                  <Clock className="w-3 h-3" />
                  {item.submittedAt}
                </span>
              </div>

              <h4 className="text-sm font-extrabold text-navy mt-1.5 leading-snug line-clamp-2">
                {item.campaignName}
              </h4>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5 truncate">
                {item.advertiser}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-0.5 text-slate-600">
                  <MapPin className="w-3 h-3 text-brand" />
                  {item.city}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-gold-soft text-gold-dark tabular-nums">
                  ₹{Number(item.budget).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Actions / Inline Rejection Input */}
          <div className="px-4 py-3 bg-slate-50 border-t border-slate-100">
            {rejectingId === item.id ? (
              <div className="space-y-2 animate-fade-in">
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={ap.reasonPlaceholder}
                  className="w-full rounded-xl bg-white border border-rose-300 px-3 py-2 text-xs text-navy focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleConfirmReject(item)}
                    className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition tap-scale"
                  >
                    {ap.confirmReject}
                  </button>
                  <button
                    onClick={() => {
                      setRejectingId(null);
                      setReason('');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-300 transition"
                  >
                    {ap.cancel}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2.5">
                <button
                  onClick={() => onApprove(item)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition tap-scale shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {ap.approve}
                </button>
                <button
                  onClick={() => setRejectingId(item.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-extrabold transition tap-scale"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  {ap.reject}
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
