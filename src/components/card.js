import { LitElement, html, css } from 'lit';

class Card extends LitElement {
    // tipos de datos que puedo ocupar String , nuumber , boolerean, array, object
  static properties = {
    src: { type: String },
    title: { type: String },
    description: { type: String }
  };

  static styles = css`
    .card {
      background-color: var(--color-surface, #fff);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: var(--shadow-card, 0 4px 10px rgba(0, 0, 0, 0.12));
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .card:hover {
      transform: translateY(-8px) scale(1);
      box-shadow: var(--shadow-card-hover, 0 8px 18px rgba(0, 0, 0, 0.2));
    }

    .card img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      display: block;
    }

    .card div {
      padding: 15px;
    }
  `;

  render() {
    return html`
      <div class="card">
        <img src="${this.src || ''}" alt="${this.title || ''}" />
        <div>
          <h3>${this.title || ''}</h3>
          <p>${this.description || ''}</p>
        </div>
      </div>
    `;
  }
}

customElements.define('my-card', Card);