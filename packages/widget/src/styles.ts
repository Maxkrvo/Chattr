export const styles = `
  :host {
    all: initial;
    display: block;
    position: fixed;
    z-index: 2147483647;
    font-family: var(--zm-font);
    color: var(--zm-text);
    font-size: 14px;
    line-height: 1.5;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .chattr-bubble,
  .zm-bubble {
    position: fixed;
    bottom: 20px;
    width: var(--zm-bubble-size);
    height: var(--zm-bubble-size);
    border-radius: 50%;
    background: var(--zm-primary);
    color: white;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: transform 0.2s ease, background 0.2s ease;
    z-index: 2147483647;
  }

  .chattr-bubble:hover,
  .zm-bubble:hover {
    transform: scale(1.05);
    background: var(--zm-primary-hover);
  }

  .chattr-bubble.bottom-right,
  .zm-bubble.bottom-right {
    right: 20px;
  }

  .chattr-bubble.bottom-left,
  .zm-bubble.bottom-left {
    left: 20px;
  }

  .zm-window {
    position: fixed;
    bottom: 90px;
    width: var(--zm-window-width);
    height: var(--zm-window-height);
    max-height: calc(100vh - 120px);
    background: var(--zm-bg);
    border-radius: var(--zm-radius);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    opacity: 0;
    transform: translateY(10px) scale(0.95);
    transition: opacity 0.2s ease, transform 0.2s ease;
    pointer-events: none;
    z-index: 2147483646;
  }

  .zm-window.open {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
  }

  .zm-window.bottom-right {
    right: 20px;
  }

  .zm-window.bottom-left {
    left: 20px;
  }

  .zm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    background: var(--zm-primary);
    color: white;
    flex-shrink: 0;
  }

  .zm-header-info {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .zm-header-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .zm-header-avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }

  .zm-header-text h3 {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    line-height: 1.3;
  }

  .zm-header-text p {
    font-size: 12px;
    opacity: 0.8;
    margin: 0;
    line-height: 1.3;
  }

  .zm-close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.8;
    transition: opacity 0.15s ease;
  }

  .zm-close:hover {
    opacity: 1;
  }

  .zm-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .zm-messages::-webkit-scrollbar {
    width: 4px;
  }

  .zm-messages::-webkit-scrollbar-thumb {
    background: var(--zm-border);
    border-radius: 2px;
  }

  .zm-message {
    display: flex;
    gap: 8px;
    max-width: 85%;
    flex-direction: column;
  }

  .zm-message.user {
    align-self: flex-end;
  }

  .zm-message-bubble {
    padding: 10px 14px;
    border-radius: 12px;
    word-break: break-word;
  }

  .zm-message.assistant .zm-message-bubble {
    background: var(--zm-bg-secondary);
    color: var(--zm-text);
    border-bottom-left-radius: 4px;
    min-height: 41px;
    box-sizing: border-box;
  }

  .zm-message.user .zm-message-bubble {
    background: var(--zm-primary);
    color: white;
    border-bottom-right-radius: 4px;
  }

  .zm-message-meta {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  .zm-message-meta:empty {
    display: none;
  }

  .zm-meta-label {
    display: block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 6px;
  }

  .zm-source-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .zm-source-card {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #fbfcfd;
    border: 1px solid var(--zm-border);
    color: var(--zm-text);
    text-decoration: none;
  }

  .zm-source-card strong {
    font-size: 12px;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .zm-source-card span {
    font-size: 11px;
    color: #6b7280;
    word-break: break-word;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .zm-source-toggle {
    align-self: flex-start;
    border: none;
    background: none;
    color: var(--zm-primary);
    padding: 0;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  .zm-chip-group,
  .zm-feedback {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .zm-chip-group .zm-meta-label,
  .zm-feedback .zm-meta-label {
    width: 100%;
    margin-bottom: 0;
  }

  .zm-chip-button,
  .zm-action-button,
  .zm-feedback-button {
    border: 1px solid var(--zm-border);
    background: white;
    color: var(--zm-text);
    border-radius: 999px;
    padding: 8px 12px;
    font-size: 12px;
    line-height: 1.2;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
  }

  .zm-chip-button:hover,
  .zm-action-button:hover,
  .zm-feedback-button:hover,
  .zm-source-card:hover {
    border-color: var(--zm-primary);
  }

  .zm-action-button {
    background: var(--zm-primary);
    border-color: var(--zm-primary);
    color: white;
  }

  .zm-action-button:hover {
    background: var(--zm-primary-hover);
    border-color: var(--zm-primary-hover);
  }

  .zm-feedback-button.active {
    background: var(--zm-bg-secondary);
    border-color: var(--zm-primary);
    color: var(--zm-text);
  }

  .zm-message-bubble p {
    margin: 0 0 8px 0;
  }

  .zm-message-bubble p:last-child {
    margin-bottom: 0;
  }

  .zm-message-bubble code {
    background: rgba(0, 0, 0, 0.06);
    padding: 2px 5px;
    border-radius: 3px;
    font-size: 13px;
    font-family: "SF Mono", Consolas, monospace;
  }

  .zm-message-bubble pre {
    background: #1e1e2e;
    color: #cdd6f4;
    padding: 12px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 8px 0;
    font-size: 13px;
  }

  .zm-message-bubble pre code {
    background: none;
    padding: 0;
    color: inherit;
  }

  .zm-message-bubble ul, .zm-message-bubble ol {
    padding-left: 20px;
    margin: 4px 0;
  }

  .zm-message-bubble a {
    color: var(--zm-primary);
    text-decoration: underline;
  }

  .zm-message.user .zm-message-bubble a {
    color: white;
  }

  .zm-input-area {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--zm-border);
    background: var(--zm-bg);
    flex-shrink: 0;
  }

  .zm-input {
    flex: 1;
    border: 1px solid var(--zm-border);
    border-radius: 12px;
    padding: 10px 14px;
    font-size: 14px;
    font-family: var(--zm-font);
    resize: none;
    outline: none;
    max-height: 120px;
    line-height: 1.4;
    background: var(--zm-bg);
    color: var(--zm-text);
    transition: border-color 0.15s ease;
  }

  .zm-input:focus {
    border-color: var(--zm-primary);
  }

  .zm-input::placeholder {
    color: #9ca3af;
  }

  .zm-send {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--zm-primary);
    color: white;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s ease, opacity 0.15s ease;
  }

  .zm-send:hover {
    background: var(--zm-primary-hover);
  }

  .zm-send:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .zm-typing {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 21px;
  }

  .zm-typing span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #9ca3af;
    animation: zm-bounce 1.4s ease-in-out infinite;
  }

  .zm-typing span:nth-child(2) {
    animation-delay: 0.2s;
  }

  .zm-typing span:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes zm-bounce {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-4px); }
  }

  .zm-error {
    text-align: center;
    padding: 8px 12px;
    background: #fef2f2;
    color: #dc2626;
    border-radius: 8px;
    font-size: 13px;
  }

  .zm-error button {
    background: none;
    border: none;
    color: #dc2626;
    text-decoration: underline;
    cursor: pointer;
    font-size: 13px;
    padding: 0;
    margin-left: 4px;
  }

  /* Proactive nudge bubble */
  .zm-nudge {
    position: fixed;
    bottom: calc(20px + var(--zm-bubble-size) + 12px);
    max-width: 240px;
    min-height: 48px;
    padding: 12px 32px 12px 16px;
    background: white;
    color: var(--zm-text);
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
    animation: zm-nudge-in 0.3s ease;
    z-index: 2147483646;
  }

  .zm-nudge.bottom-right {
    right: 20px;
  }

  .zm-nudge.bottom-left {
    left: 20px;
  }

  .zm-nudge::after {
    content: "";
    position: absolute;
    bottom: -12px;
    width: 0;
    height: 0;
    border: 6px solid transparent;
  }

  .zm-nudge.bottom-right::after {
    right: 24px;
    border-top-color: white;
  }

  .zm-nudge.bottom-left::after {
    left: 24px;
    border-top-color: white;
  }

  .zm-nudge p {
    margin: 0;
  }

  .zm-nudge-close {
    position: absolute;
    top: 4px;
    right: 6px;
    background: none;
    border: none;
    font-size: 16px;
    color: #9ca3af;
    cursor: pointer;
    padding: 2px 4px;
    line-height: 1;
  }

  .zm-nudge-close:hover {
    color: var(--zm-text);
  }

  @keyframes zm-nudge-in {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 480px) {
    .zm-nudge {
      bottom: calc(20px + var(--zm-bubble-size) + 12px);
      max-width: min(280px, calc(100vw - 32px));
    }

    .zm-nudge.bottom-right {
      right: 20px;
    }

    .zm-nudge.bottom-left {
      left: 20px;
    }

    .zm-nudge.bottom-right::after {
      right: 24px;
    }

    .zm-nudge.bottom-left::after {
      left: 24px;
    }

    .zm-window {
      width: 100vw;
      height: 100vh;
      max-height: 100vh;
      bottom: 0;
      right: 0;
      left: 0;
      border-radius: 0;
    }
  }
`;
