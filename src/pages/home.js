import { LitElement, html, css } from 'lit';

class HomePage extends LitElement {
  static styles = css`
    :host{
    diaplay: block;
    padding: 20px;}
  `;

  render() {
    return html`
    <h2>Esta es la página de home</h2>
    `;
  }
}

customElements.define('home-page', HomePage);