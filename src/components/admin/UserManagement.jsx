import React, { useMemo, useState } from 'react';
import { Search, ShieldCheck, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function UserManagement({ users, onUpdateStatus }) {
  const { t } = useApp();
  const u = t.adminPage.users;
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (usr) =>
        usr.name.toLowerCase().includes(q) ||
        usr.handle.toLowerCase().includes(q) ||
        usr.city.toLowerCase().includes(q) ||
        usr.role.toLowerCase().includes(q)
    );
  }, [users, query]);

  const statusPill = (status) => {
    if (status === 'Active') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'Suspended') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  const kycPill = (kyc) => {
    if (kyc === 'Verified') return 'bg-emerald-50 text-emerald-700';
    if (kyc === 'Pending') return 'bg-amber-50 text-amber-700';
    return 'bg-slate-100 text-slate-500';
  };

  return (
    <div className="space-y-3.5">
      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={u.searchPlaceholder}
          className="w-full rounded-2xl bg-white border border-slate-200 pl-10 pr-4 py-2.5 text-xs font-semibold text-navy shadow-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
        />
      </div>

      {/* Empty Search State */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 py-12 px-4 text-center shadow-card">
          <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-600">
            No matching users or advertisers found.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Try searching another name, @handle, role, or city.
          </p>
        </div>
      ) : (
        <>
          {/* MOBILE: Cards (< md) */}
          <div className="md:hidden space-y-2.5">
        {filtered.map((usr) => (
          <div
            key={usr.id}
            className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-3.5 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-extrabold text-navy">{usr.name}</p>
                <p className="text-[11px] font-medium text-slate-500">
                  {usr.handle} • {usr.role} • {usr.city}
                </p>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold ${statusPill(
                  usr.status
                )}`}
              >
                {usr.status}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-bold">
              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-navy">
                Trust: {usr.trustScore}/100
              </span>
              <span className={`px-2 py-0.5 rounded-md inline-flex items-center gap-1 ${kycPill(usr.kyc)}`}>
                <ShieldCheck className="w-3 h-3" />
                18+ {usr.kyc}
              </span>
            </div>

            <div className="flex gap-1.5 pt-2 border-t border-slate-100">
              {usr.status !== 'Active' && (
                <button
                  onClick={() => onUpdateStatus(usr, 'Active')}
                  className="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold tap-scale"
                >
                  {u.verify}
                </button>
              )}
              {usr.status !== 'Suspended' && (
                <button
                  onClick={() => onUpdateStatus(usr, 'Suspended')}
                  className="flex-1 py-1.5 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-bold tap-scale"
                >
                  {u.suspend}
                </button>
              )}
              {usr.status !== 'Banned' && (
                <button
                  onClick={() => onUpdateStatus(usr, 'Banned')}
                  className="flex-1 py-1.5 rounded-lg bg-rose-100 text-rose-700 text-[11px] font-bold tap-scale"
                >
                  {u.ban}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP: Structured Table (md+) */}
      <div className="hidden md:block rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">User / Account</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4 text-center">Trust Score</th>
                <th className="py-3 px-4 text-center">18+ KYC</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((usr) => (
                <tr key={usr.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3 px-4">
                    <p className="font-extrabold text-navy">{usr.name}</p>
                    <p className="text-[10.5px] text-slate-400 font-medium">{usr.handle}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-md bg-brand-soft/60 text-brand text-[11px] font-bold">
                      {usr.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-semibold">
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="w-3 h-3 text-brand" />
                      {usr.city}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center font-extrabold text-navy tabular-nums">
                    {usr.trustScore}/100
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold ${kycPill(
                        usr.kyc
                      )}`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      {usr.kyc}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${statusPill(
                        usr.status
                      )}`}
                    >
                      {usr.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                    {usr.status !== 'Active' && (
                      <button
                        onClick={() => onUpdateStatus(usr, 'Active')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-bold transition tap-scale"
                      >
                        {usr.status === 'Banned' ? u.reactivate : u.verify}
                      </button>
                    )}
                    {usr.status !== 'Suspended' && (
                      <button
                        onClick={() => onUpdateStatus(usr, 'Suspended')}
                        className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-[10.5px] font-bold transition tap-scale"
                      >
                        {u.suspend}
                      </button>
                    )}
                    {usr.status !== 'Banned' && (
                      <button
                        onClick={() => onUpdateStatus(usr, 'Banned')}
                        className="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-[10.5px] font-bold transition tap-scale"
                      >
                        {u.ban}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
