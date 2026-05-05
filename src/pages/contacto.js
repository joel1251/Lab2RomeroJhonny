import { LitElement, html, css } from 'lit';

class ContactoPage extends LitElement {
  static styles = css`
    .contacto {
      max-width: 820px;
      margin: 30px auto;
      padding: 24px;
      border-radius: 8px;
      background: var(--color-surface, #fff);
      box-shadow: var(--shadow-soft, 0 2px 8px rgba(0,0,0,0.06));
      border: 1px solid var(--color-border, #e6e6e6);
    }

    h2 {
      margin: 0 0 8px;
      color: var(--color-text, #111);
    }

    p {
      margin: 0 0 18px;
      color: var(--color-muted, #666);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 12px;
    }

    .item {
      background: var(--color-surface-soft, #fafafa);
      border: 1px solid var(--color-border-soft, #eee);
      border-radius: 8px;
      padding: 14px;
    }

    .label {
      font-size: 13px;
      color: #666;
      margin-bottom: 5px;
    }

    .valor {
      font-weight: 600;
      color: var(--color-text, #111);
      word-break: break-word;
    }
  `;

  render() {
    return html`
      <section class="contacto">
        <h2>Contacto</h2>
        <p>Información de contacto del laboratorio.</p>

        <div class="grid">
          <article class="item">
            <div class="label">Estudiante</div>
            <div class="valor">Jhonny Joel Romero Lopez</div>
          </article>

          <article class="item">
            <div class="label">Correo</div>
            <div class="valor">jjromero5@espe.edu.ec</div>
          </article>

          <article class="item">
            <div class="label">Teléfono</div>
            <div class="valor">+593997173609</div>
          </article>

          <article class="item">
            <div class="label">Materia</div>
            <div class="valor">Programación Integrativa de Componentes Web</div>
          </article>
        </div>
      </section>
    `;
  }
}

customElements.define('contacto-page', ContactoPage);
