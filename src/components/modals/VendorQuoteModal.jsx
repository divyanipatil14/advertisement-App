import React, { useState, useEffect } from 'react';
import { X, Send, BadgeCheck, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { VENDOR_SERVICES } from '../../data/marketplaceData';

export default function VendorQuoteModal() {
  const {
    language,
    t,
    selectedVendorForQuote,
    setSelectedVendorForQuote,
    submitVendorQuote,
  } = useApp();

  const qm = t.vendors.quoteModal;
  const [service, setService] = useState('pamphlet');
  const [quantity, setQuantity] = useState('');
  const [city, setCity] = useState('Indore');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedVendorForQuote) {
      setService(selectedVendorForQuote.services[0] || 'pamphlet');
      setCity(selectedVendorForQuote.city || 'Indore');
      setQuantity('');
      setPhone('');
      setNote('');
      setError('');
    }
  }, [selectedVendorForQuote]);

  if (!selectedVendorForQuote) return null;
  const vendor = selectedVendorForQuote;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!quantity.trim() || !phone.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया मात्रा/साइज और संपर्क नंबर भरें।'
          : 'Please enter quantity/size and contact number.'
      );
      return;
    }
    submitVendorQuote({
      vendor,
      service,
      quantity: quantity.trim(),
      city: city.trim() || vendor.city,
      phone: phone.trim(),
      note: note.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={qm.title}
    >
      <div className="fixed inset-0" onClick={() => setSelectedVendorForQuote(null)} />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-slide-up sm:animate-fade-in"
      >
        <div className="bg-gradient-to-r from-navy via-slate-900 to-brand text-white px-5 py-4 flex items-start justify-between gap-2 shrink-0">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold mb-1">
              <BadgeCheck className="w-3 h-3" />
              {language === 'hi' ? vendor.nameHi : vendor.name}
            </span>
            <h3 className="text-lg font-extrabold leading-tight">{qm.title}</h3>
            <p className="text-[11px] text-slate-300 mt-0.5">{qm.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedVendorForQuote(null)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 overflow-y-auto">
          <div>
            <label className="block text-xs font-extrabold text-navy mb-1.5">
              {qm.serviceLabel}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {VENDOR_SERVICES.map((sv) => (
                <button
                  type="button"
                  key={sv.id}
                  onClick={() => setService(sv.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition tap-scale ${
                    service === sv.id
                      ? 'bg-brand text-white border-brand shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand/50'
                  }`}
                >
                  {language === 'hi' ? sv.labelHi : sv.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                {qm.quantityLabel} *
              </label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setError('');
                }}
                placeholder={qm.quantityPlaceholder}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-brand" />
                {qm.cityLabel}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {qm.phoneLabel} *
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              placeholder={qm.phonePlaceholder}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {qm.noteLabel}
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={qm.notePlaceholder}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30 resize-none"
            />
          </div>

          {error && <p className="text-[11px] font-bold text-rose-600">{error}</p>}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs sm:text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
          >
            <Send className="w-4 h-4" />
            {qm.submitBtn}
          </button>
        </div>
      </form>
    </div>
  );
}
