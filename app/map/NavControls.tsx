"use client";

declare global {
  interface Window {
    handleNavForm?: () => void;
    clearNav?: () => void;
  }
}

export function NavGoButton() {
  return (
    <button className="btn nav-btn-go" onClick={() => window.handleNavForm?.()}>
      出發
    </button>
  );
}

export function NavClearButton() {
  return (
    <button className="btn btn-secondary nav-btn-clear" onClick={() => window.clearNav?.()}>
      清除
    </button>
  );
}
