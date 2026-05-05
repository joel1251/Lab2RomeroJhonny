import { LitElement, html, css } from 'lit';

class AcercaPage extends LitElement {
  static styles = css`
    .acerca {
      max-width: 900px;
      margin: 30px auto;
      padding: 24px;
      border-radius: 8px;
      background: var(--color-surface, #fff);
      box-shadow: var(--shadow-soft, 0 2px 8px rgba(0,0,0,0.06));
      border: 1px solid var(--color-border, #e6e6e6);
    }

    h2 {
      margin-top: 0;
      color: var(--color-text, #111);
    }

    p {
      color: var(--color-text-soft, #444);
      line-height: 1.6;
    }

    ul {
      margin: 14px 0 0;
      padding-left: 18px;
      color: #222;
    }

    li {
      margin: 8px 0;
    }
  `;

  render() {
  return html`
    <section class="acerca">
      <h2>Acerca de la aplicación</h2>

      <p>
        Esta aplicación fue desarrollada utilizando Web Components con la librería Lit,
        aplicando buenas prácticas de desarrollo moderno.
      </p>

      <ul>
        <li>Uso de Lit para componentes reactivos</li>
        <li>Router con navegación dinámica</li>
        <li>Componentes reutilizables</li>
      </ul>
    </section>
  `;
}
}

customElements.define('acerca-page', AcercaPage);
