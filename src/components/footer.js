import { LitElement, html, css } from 'lit';

class Footer extends LitElement {
  static styles = css`
    footer {
      background: var(--color-dark, #222);
      color: var(--color-light, #fff);
      text-align: center;
      margin-top: 15px;
      padding: 12px 16px;
      font-family: Arial, sans-serif;
    }

    nav {
      margin-top: 8px;
    }

    nav a {
      color: var(--color-light, #fff);
      margin: 0 8px;
      text-decoration: none;
      font-size: 14px;
    }

    nav a:hover {
      text-decoration: underline;
    }
  `;

  render() {
    return html`
      <footer>
        <div>Todos los derechos reservados - Espe 2026</div>
      
      </footer>
    `;
  }
}

customElements.define('my-footer', Footer);