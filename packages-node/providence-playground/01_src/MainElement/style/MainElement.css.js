import { css } from 'lit-element';

export default css`
  :host {
    --sb-bg: #1c1f25;
    --sb-bg-raised: #23262d;
    --sb-border: #30343d;
    --sb-text: #e6e6e6;
    --sb-text-muted: #9099a6;
    --sb-accent: #1389fd;
  }

  iframe,
  textarea {
    border-radius: 6px;
  }

  iframe {
    height: 20rem;
    width: 100%;
    border: solid 1px var(--sb-border);
  }

  .main-grid {
    display: grid;
    grid-template-columns: 260px 1fr 1fr;
    grid-template-rows: 48px 1fr 180px;
    gap: 0;
    height: 100vh;
    width: 100%;
    position: relative;
    background: var(--sb-bg);
    color: var(--sb-text);

    grid-template-areas:
      'header  header  header'
      'sidebar editor preview'
      'terminal  terminal  terminal';
  }

  .main-grid__header {
    grid-area: header;
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    padding: 0 16px;
    height: 48px;
    background: var(--sb-bg);
    border-bottom: 1px solid var(--sb-border);
  }

  .main-grid__header h1 {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.01em;
    color: var(--sb-text);
    text-transform: none;
  }

  .main-grid__header h1 .-highlight-text {
    color: var(--sb-text-muted);
    font-weight: 400;
  }

  .main-grid__header .-super-text {
    font-size: 10px;
    color: var(--sb-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .main-grid__sidebar {
    width: 100%;
    height: 100%;
    overflow: auto;
    grid-area: sidebar;
    background: var(--sb-bg-raised);
    border-right: 1px solid var(--sb-border);
    padding: 4px 0;
  }

  .main-grid__editor {
    width: 100%;
    height: 100%;
    grid-area: editor;
    border-right: 1px solid var(--sb-border);
  }

  .main-grid__preview {
    grid-area: preview;
    background: var(--sb-bg-raised);
  }

  .main-grid__terminal {
    grid-area: terminal;
    background: #14161a;
    border-top: 1px solid var(--sb-border);
    padding: 8px 12px;
  }

  .editor {
    height: 100%;
    position: relative;
    display: block;
    outline: none;
    overflow: scroll;
    background: var(--sb-bg);
  }

  .accordion-heading {
    background: none;
    border: none;
    padding: 8px 12px;
    display: block;
    width: 100%;
    outline: none;
    border-bottom: 1px solid var(--sb-border);
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;
    text-transform: none;
    font-size: 12px;
    font-weight: 500;
    color: var(--sb-text-muted);
  }

  .accordion-heading:hover {
    color: var(--sb-text);
    background: rgba(255, 255, 255, 0.03);
  }

  .accordion-heading[aria-expanded='true'] .accordion-heading__icon svg {
    transform: rotate(90deg);
  }

  .fieldset {
    display: flex;
    flex-direction: column;
    border: none;
    font-size: var(--font-size-0);
    gap: var(--size-0);
  }

  .fieldset label {
    display: flex;
    align-items: end;
  }
`;
