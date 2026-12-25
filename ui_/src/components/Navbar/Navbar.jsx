import { useEffect, useState } from 'react';
import { Bell, Check, LogOut, Search, Settings, User, X } from 'lucide-react';
import { resolveMediaUrl } from '../../api/AxiosClient';
import { BLINK_COLORS, THEME_PRESETS } from '../../store/themes';
import SoulmateLogo from '../Layout/SoulmateLogo';
import './Navbar.css';

function UserAvatarSvg({ name }) {
  const palette = {
    Guru: { shirt: '#3B82F6', hair: '#111827', female: false },
    Tamali: { shirt: '#7C3AED', hair: '#1E2430', female: true },
    Kunal: { shirt: '#3B82F6', hair: '#1E2430', female: false },
    Ankita: { shirt: '#10B981', hair: '#111827', female: true },
    Jeet: { shirt: '#2563EB', hair: '#111827', female: false },
  };
  const style = palette[name] || { shirt: '#3B82F6', hair: '#111827', female: false };

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      {style.female && (
        <path
          d="M24 46 C24 18, 76 18, 76 46 L80 82 C68 86, 32 86, 20 82 Z"
          fill={style.hair}
        />
      )}
      <path d="M16 100 C16 75, 84 75, 84 100 Z" fill={style.shirt} />
      <rect x="41" y="60" width="18" height="20" rx="6" fill="#F1C27D" />
      <circle cx="50" cy="44" r="21" fill="#F1C27D" />
      <path
        d={
          style.female
            ? 'M29 42 C30 22, 70 22, 71 42 C64 30, 46 28, 29 42 Z'
            : 'M28 40 C28 19, 72 19, 72 40 C66 28, 34 28, 28 40 Z'
        }
        fill={style.hair}
      />
      <circle cx="42.5" cy="43" r="2.3" fill="#111827" />
      <circle cx="57.5" cy="43" r="2.3" fill="#111827" />
      <path
        d="M43.5 53 Q50 58 56.5 53"
        stroke="#111827"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({
  user,
  isOnline = true,
  searchQuery = '',
  onSearchChange,
  notifications = [],
  hasUnreadNotification = false,
  onMarkNotificationsRead,
  onClearNotifications,
  themeId = 'cosmic-blue',
  blinkColorId = 'blue',
  onApplyTheme,
  onLogout,
  onNavigateFeed,
  onNavigateProfile,
  onNavigateSettings,
}) {
  const [showThemePopover, setShowThemePopover] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const [draftThemeId, setDraftThemeId] = useState(themeId);
  const [draftBlinkId, setDraftBlinkId] = useState(blinkColorId);

  useEffect(() => {
    setDraftThemeId(themeId);
    setDraftBlinkId(blinkColorId);
  }, [themeId, blinkColorId]);

  const displayName = user?.name || 'Member';
  const displayHandle = user?.username ? `@${user.username}` : '@member';
  const safeAvatar = resolveMediaUrl(user?.avatar_url);

  const handleOpenNotifs = () => {
    const next = !showNotifs;
    setShowNotifs(next);
    setShowMenu(false);
    setShowThemePopover(false);
    if (next) {
      onMarkNotificationsRead?.();
    }
  };

  const handleApplyThemeClick = () => {
    onApplyTheme?.({ themeId: draftThemeId, blinkColorId: draftBlinkId });
    setShowThemePopover(false);
  };

  return (
    <header className="sm-navbar">
      <div className="sm-navbar-inner">
        <div className="sm-brand-cluster sm-dropdown-wrap">
          <button
            type="button"
            className={`sm-logo-badge-btn ${showThemePopover ? 'is-open' : ''}`}
            aria-label="Switch Theme and Colors"
            aria-expanded={showThemePopover}
            title="Switch Theme & Colors"
            onClick={() => {
              setShowThemePopover((prev) => !prev);
              setShowNotifs(false);
              setShowMenu(false);
            }}
          >
            <SoulmateLogo size={25} />
          </button>

          <button
            type="button"
            className="sm-brand"
            onClick={onNavigateFeed}
            aria-label="Soulmate Home"
          >
            <span className="sm-brand-text">Soulmate</span>
          </button>

          {showThemePopover && (
            <div
              className="sm-popover sm-theme-popover"
              role="dialog"
              aria-label="Switch Theme and Colors"
            >
              <div className="sm-popover-head">
                <span>Switch Theme &amp; Colors</span>
                <button
                  type="button"
                  className="sm-popover-close"
                  aria-label="Close theme switcher"
                  onClick={() => setShowThemePopover(false)}
                >
                  <X size={14} />
                </button>
              </div>

              <div className="sm-theme-grid">
                {THEME_PRESETS.map((preset) => {
                  const selected = draftThemeId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`sm-theme-option ${selected ? 'is-selected' : ''}`}
                      onClick={() => setDraftThemeId(preset.id)}
                    >
                      <span
                        className="sm-theme-swatch"
                        style={{ backgroundColor: preset.swatch }}
                      >
                        {selected && <Check size={14} strokeWidth={3} />}
                      </span>
                      <strong>{preset.name}</strong>
                      <span>{preset.subtitle}</span>
                    </button>
                  );
                })}
              </div>

              <div className="sm-blink-section">
                <span className="sm-blink-label">Blink Notification Color</span>
                <div className="sm-blink-row">
                  {BLINK_COLORS.map((item) => {
                    const active = draftBlinkId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`sm-blink-chip ${active ? 'is-active' : ''}`}
                        onClick={() => setDraftBlinkId(item.id)}
                      >
                        <span
                          className="sm-blink-dot"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                className="sm-apply-theme-btn"
                onClick={handleApplyThemeClick}
              >
                Apply Theme
              </button>
            </div>
          )}
        </div>

        <div
          className={`sm-search-box ${hasUnreadNotification ? 'is-notifying' : ''}`}
        >
          <Search size={16} className="sm-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="sm-search-input"
            placeholder="Search posts, friends, groups..."
            aria-label="Search posts, friends, groups"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            onFocus={() => {
              if (hasUnreadNotification) onMarkNotificationsRead?.();
            }}
          />
          {searchQuery ? (
            <button
              type="button"
              className="sm-search-clear"
              aria-label="Clear search"
              onClick={() => onSearchChange?.('')}
            >
              <X size={14} />
            </button>
          ) : (
            <button
              type="button"
              className={`sm-search-notif-pill ${
                hasUnreadNotification ? 'is-unread' : ''
              }`}
              aria-label="Toggle notifications"
              title="Notifications"
              onClick={handleOpenNotifs}
            >
              <Bell size={13} />
              {notifications.length > 0 && (
                <span>{notifications.length}</span>
              )}
            </button>
          )}
        </div>

        <div className="sm-navbar-actions">
          <div className="sm-dropdown-wrap sm-desktop-notif-wrap">
            <button
              type="button"
              className={`sm-icon-btn ${hasUnreadNotification ? 'is-notifying' : ''}`}
              aria-label="Notifications"
              aria-expanded={showNotifs}
              onClick={handleOpenNotifs}
            >
              <Bell size={18} />
              {notifications.length > 0 && <span className="sm-notif-dot" />}
            </button>
          </div>

          {showNotifs && (
            <div
              className="sm-popover sm-notif-popover"
              role="region"
              aria-label="Notifications"
            >
              <div className="sm-popover-head">
                <span>Notifications</span>
                {notifications.length > 0 && (
                  <button
                    type="button"
                    className="sm-popover-link"
                    onClick={onClearNotifications}
                  >
                    Clear all
                  </button>
                )}
              </div>
              {notifications.length === 0 ? (
                <p className="sm-popover-empty">You are all caught up.</p>
              ) : (
                <ul className="sm-notif-list">
                  {notifications.map((item) => (
                    <li key={item.id} className="sm-notif-item">
                      <p>{item.text}</p>
                      <span>{item.time}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="sm-dropdown-wrap">
            <button
              type="button"
              className="sm-user-pill"
              aria-label="Account menu"
              aria-expanded={showMenu}
              onClick={() => {
                setShowMenu((prev) => !prev);
                setShowNotifs(false);
                setShowThemePopover(false);
              }}
            >
              <span className="sm-user-pill-avatar">
                {safeAvatar ? (
                  <img
                    src={safeAvatar}
                    alt={displayName}
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <UserAvatarSvg name={displayName} />
                )}
                <span
                  className={`sm-online-indicator ${
                    isOnline ? 'is-online' : 'is-offline'
                  }`}
                />
              </span>
              <span className="sm-user-pill-meta">
                <strong>{displayName}</strong>
                <span>{displayHandle}</span>
              </span>
            </button>

            {showMenu && (
              <div className="sm-popover sm-user-popover" role="menu">
                <div className="sm-user-popover-card">
                  <span className="sm-user-popover-avatar">
                    {safeAvatar ? (
                      <img src={safeAvatar} alt={displayName} />
                    ) : (
                      <UserAvatarSvg name={displayName} />
                    )}
                  </span>
                  <div className="sm-user-popover-info">
                    <strong>{displayName}</strong>
                    <span>{displayHandle}</span>
                    <small className={isOnline ? 'is-online' : 'is-offline'}>
                      {isOnline ? 'Online' : 'Offline'}
                    </small>
                  </div>
                </div>

                {onNavigateProfile && (
                  <button
                    type="button"
                    className="sm-menu-item-btn"
                    role="menuitem"
                    onClick={() => {
                      setShowMenu(false);
                      onNavigateProfile();
                    }}
                  >
                    <User size={15} />
                    <span>User Profile</span>
                  </button>
                )}

                {onNavigateSettings && (
                  <button
                    type="button"
                    className="sm-menu-item-btn"
                    role="menuitem"
                    onClick={() => {
                      setShowMenu(false);
                      onNavigateSettings();
                    }}
                  >
                    <Settings size={15} />
                    <span>All Settings</span>
                  </button>
                )}

                <button
                  type="button"
                  className="sm-logout-btn"
                  role="menuitem"
                  onClick={() => {
                    setShowMenu(false);
                    onLogout?.();
                  }}
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
