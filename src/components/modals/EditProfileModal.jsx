import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function EditProfileModal() {
  const { t, userProfile, showEditProfileModal, setShowEditProfileModal, updateProfile } = useApp();
  const em = t.profilePage.editModal;

  const [name, setName] = useState(userProfile.name);
  const [handle, setHandle] = useState(userProfile.handle);
  const [bio, setBio] = useState(userProfile.bio);
  const [city, setCity] = useState(userProfile.city);

  useEffect(() => {
    if (showEditProfileModal) {
      setName(userProfile.name);
      setHandle(userProfile.handle);
      setBio(userProfile.bio);
      setCity(userProfile.city);
    }
  }, [showEditProfileModal, userProfile]);

  if (!showEditProfileModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedHandle = handle.trim().startsWith('@')
      ? handle.trim()
      : `@${handle.trim() || 'indore_user'}`;
    updateProfile({
      name: name.trim() || userProfile.name,
      handle: formattedHandle,
      bio: bio.trim() || userProfile.bio,
      city: city.trim() || userProfile.city,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/70 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setShowEditProfileModal(false)} />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-7 sm:pb-5 shadow-2xl animate-slide-up sm:animate-fade-in"
      >
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-3 sm:hidden" />

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-extrabold text-navy">{em.title}</h3>
          <button
            type="button"
            onClick={() => setShowEditProfileModal(false)}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">{em.nameLabel}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">{em.handleLabel}</label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">{em.cityLabel}</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">{em.bioLabel}</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-medium text-navy focus:outline-none focus:ring-2 focus:ring-brand/30 resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
        >
          <Check className="w-4 h-4 stroke-[3px]" />
          {em.saveBtn}
        </button>
      </form>
    </div>
  );
}
