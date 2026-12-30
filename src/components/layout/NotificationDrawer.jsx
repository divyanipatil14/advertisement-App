import React from 'react';
import { X, CheckCheck, Sparkles, Bell, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INDORE_AREAS } from '../../data/mockData';

export default function NotificationDrawer() {
  const {
    language,
    t,
    notifications,
    unreadCount,
    showNotifications,
    setShowNotifications,
    markAllNotificationsRead,
    markNotificationRead,
    dismissNotification,
    setActiveTab,
    selectArea,
  } = useApp();

  if (!showNotifications) return null;

  const nd = t.notificationDrawer;
  const todayItems = notifications.filter((n) => (n.group || 'today') === 'today');
  const earlierItems = notifications.filter((n) => n.group === 'earlier');

  const handleItemClick = (item) => {
    markNotificationRead(item.id);
    if (item.areaId) {
      const area = INDORE_AREAS.find((a) => a.id === item.areaId);
      if (area) selectArea(area);
    }
    if (item.targetTab) {
      setActiveTab(item.targetTab);
    }
    setShowNotifications(false);
  };

  const renderGroup = (title, items) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-2">
        <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
          {title}
        </p>
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`group relative rounded-2xl border p-3.5 cursor-pointer transition hover:shadow-sm ${
                item.unread
                  ? 'bg-brand-soft/45 border-brand/30 hover:bg-brand-soft/65'
                  : 'bg-slate-50/70 border-slate-200/80 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2 pr-5">
                <p className="text-xs font-extrabold text-navy leading-snug">
                  {language === 'hi' ? item.titleHi : item.title}
                </p>
                {item.unread && (
                  <span className="w-2 h-2 mt-1 rounded-full bg-brand shrink-0 ring-4 ring-brand/15" />
                )}
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed pr-4">
                {language === 'hi' ? item.descHi : item.desc}
              </p>
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="font-semibold text-slate-400">
                  {language === 'hi' ? item.timeHi || item.time : item.time}
                </span>
                {item.targetTab && (
                  <span className="inline-flex items-center gap-0.5 font-extrabold text-brand group-hover:translate-x-0.5 transition-transform">
                    {nd.tapHint}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  dismissNotification(item.id);
                }}
                className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full hover:bg-slate-200/80 text-slate-400 hover:text-navy flex items-center justify-center transition"
                aria-label={nd.dismiss}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-stretch lg:justify-end bg-navy/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={nd.title}
    >
      <div className="fixed inset-0" onClick={() => setShowNotifications(false)} />

      {/* Mobile: Bottom / Full Sheet | Desktop: Right Slide-Over Drawer */}
      <aside className="relative z-10 w-full max-w-md lg:max-w-[400px] mx-auto lg:mx-0 bg-white rounded-t-3xl lg:rounded-none shadow-2xl flex flex-col max-h-[85vh] lg:max-h-full lg:h-full animate-slide-up lg:animate-slide-in-right overflow-hidden">
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mt-3 lg:hidden" />

        {/* Drawer Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-navy via-indigo-950 to-brand text-white flex items-start justify-between gap-2 shrink-0 mt-1 lg:mt-0">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-light" />
              <h3 className="text-base font-extrabold leading-tight">{nd.title}</h3>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold tabular-nums">
                  {unreadCount} {language === 'hi' ? 'नई' : 'new'}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5">{nd.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowNotifications(false)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mark All Read Toolbar */}
        {notifications.length > 0 && (
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between shrink-0">
            <span className="text-[11px] font-bold text-slate-500">
              {language === 'hi'
                ? `कुल ${notifications.length} • ${unreadCount} अपठित`
                : `${notifications.length} total • ${unreadCount} unread`}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-brand hover:underline"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                {nd.markAllRead}
              </button>
            )}
          </div>
        )}

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {notifications.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <Bell className="w-7 h-7" />
              </div>
              <p className="text-sm font-bold text-slate-600">{nd.empty}</p>
            </div>
          ) : (
            <>
              {renderGroup(nd.today, todayItems)}
              {renderGroup(nd.earlier, earlierItems)}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
