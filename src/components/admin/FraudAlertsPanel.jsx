import React from 'react';
import { ShieldAlert, Search, Ban, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function FraudAlertsPanel({ alerts, onAction }) {
  const { t } = useApp();
  const f = t.adminPage.fraud;

  const sevCls = (severity) => {
    if (severity === 'High Risk') return 'bg-rose-100 text-rose-700 border-rose-200';
    return 'bg-amber-100 text-amber-800 border-amber-200';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {alerts.map((alert) => {
        const isClosed = alert.status === 'Resolved' || alert.status === 'Blocked';
        return (
          <div
            key={alert.id}
            className={`rounded-3xl bg-white border shadow-card p-4 flex flex-col justify-between gap-3 transition ${
              isClosed ? 'border-slate-200 opacity-75' : 'border-rose-200/80'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${sevCls(
                    alert.severity
                  )}`}
                >
                  <ShieldAlert className="w-3 h-3" />
                  {alert.severity}
                </span>
                <span className="text-[10.5px] text-slate-400 font-semibold inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </span>
              </div>

              <h4 className="text-sm font-extrabold text-navy leading-snug">{alert.title}</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{alert.detail}</p>
              <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono font-bold text-slate-500">{alert.target}</span>
                <span
                  className={`px-2 py-0.5 rounded-md font-extrabold ${
                    alert.status === 'Open'
                      ? 'bg-rose-50 text-rose-600'
                      : alert.status === 'Investigating'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {alert.status}
                </span>
              </div>
            </div>

            {!isClosed && (
              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => onAction(alert, 'Investigating')}
                  className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold transition tap-scale"
                >
                  <Search className="w-3.5 h-3.5" />
                  {f.investigate}
                </button>
                <button
                  onClick={() => onAction(alert, 'Blocked')}
                  className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition tap-scale"
                >
                  <Ban className="w-3.5 h-3.5" />
                  {f.block}
                </button>
                <button
                  onClick={() => onAction(alert, 'Resolved')}
                  className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition tap-scale"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {f.resolve}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
