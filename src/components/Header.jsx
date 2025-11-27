import React from 'react';

export default function Header({ theme, onToggleTheme, onLogoClick }) {
  return (
    <header>
      <div className="container header-inner">
        <h1
          className="logo"
          id="go-home"
          onClick={onLogoClick}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <img
            src="/img/logo/sugar-checker-logo.png"
            alt="Logo Sugar Checker"
            className="logo-img"
          />
          <span className="logo-text">
            Sugar<span> Checker</span>
          </span>
        </h1>

        <div className="header-right">
          <div className="theme-switch">
            <input
              type="checkbox"
              id="theme-toggle"
              aria-label="Ganti tema (Light/Dark)"
              checked={theme === 'dark'}
              onChange={onToggleTheme}
            />
            <label htmlFor="theme-toggle" className="switch">
              <span className="sun" aria-hidden="true">☀️</span>
              <span className="moon" aria-hidden="true">🌙</span>
            </label>
          </div>
        </div>
      </div>
    </header>
  );
}
