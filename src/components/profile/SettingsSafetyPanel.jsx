import React from 'react';
import {
  Globe,
  ShieldCheck,
  Lock,
  FileText,
  LogOut,
  Trash2,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function SettingsSafetyPanel() {
  const {
    language,
    toggleLanguage,
    t,
    isPrivateAccount,
    setIsPrivateAccount,
    showToast,
  } = useApp();
  const s = t.profilePage.settings;

  return (
    <div className="space-y-3.5">
      {/* Main Settings Card */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card divide-y divide-slate-100 overflow-hidden">
        {/* Language Toggle */}
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-navy">{s.languageTitle}</p>
              <p className="text-[11px] text-slate-500">{s.languageSub}</p>
            </div>
          </div>
          <button
            onClick={toggleLanguage}
            className="px-3.5 py-1.5 rounded-full bg-navy text-white text-xs font-extrabold hover:bg-brand transition tap-scale shrink-0"
          >
            {language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}
          </button>
        </div>

        {/* 18+ KYC Status */}
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-navy">{s.kycTitle}</p>
              <p className="text-[11px] text-slate-500">{s.kycSub}</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-extrabold shrink-0">
            {t.profilePage.verified} ✓
          </span>
        </div>

        {/* Account Privacy Toggle */}
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-navy">{s.privacyTitle}</p>
              <p className="text-[11px] text-slate-500">{s.privacySub}</p>
            </div>
          </div>
          <button
            onClick={() => setIsPrivateAccount((prev) => !prev)}
            className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${
              isPrivateAccount ? 'bg-brand' : 'bg-slate-300'
            }`}
            role="switch"
            aria-checked={isPrivateAccount}
            aria-label={s.privacyTitle}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                isPrivateAccount ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        {/* Legal Links */}
        {[s.termsTitle, s.policyTitle].map((label) => (
          <button
            key={label}
            onClick={() => showToast(`${label} (demo preview)`, 'info')}
            className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-navy">{label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        ))}
      </div>

      {/* Danger / Account Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          onClick={() => showToast(s.logoutToast, 'info')}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-100 text-navy text-xs font-extrabold transition tap-scale"
        >
          <LogOut className="w-4 h-4" />
          {s.logoutBtn}
        </button>
        <button
          onClick={() => showToast(s.deleteToast, 'info')}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-600 text-xs font-extrabold transition tap-scale"
        >
          <Trash2 className="w-4 h-4" />
          {s.deleteBtn}
        </button>
      </div>
    </div>
  );
}
