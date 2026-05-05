import { LitElement, html, css } from 'lit';

class GalleryPage extends LitElement {
  static styles = css`
    .gallery {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 16px;
      padding: 16px;
    }
  `;

  get elements() {
    return [
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs1OtM7dKWRBrkYKSSnldgGFOYJicEf-PpieXLBgTepd2TYEGWFViCaGKBv4Ei1BbvNiq7Fcr61tCbd26Exzgl0O0rsq2J6wE9KMSuNBU&s=10",
        title: "Cachorro",
        description: "Cachorro en exterior con expresión atenta.",
        alt: "Cachorro mirando hacia la cámara"
      },
      {
        src: "https://www.zooplus.co.uk/magazine/wp-content/uploads/2018/03/fotolia_80512914-1024x688.webp",
        title: "Rottweiler",
        description: "Rottweiler adulto de pelaje negro y marrón.",
        alt: "Perro rottweiler en primer plano"
      },
      {
        src: "https://www.vitakraft.com/fileadmin/_processed_/1/3/csm_el_origen_del_perro_3cc21c0da1.jpg",
        title: "Perro Lobo",
        description: "Perro de rasgos similares a lobo en campo abierto.",
        alt: "Perro lobo de pie en el césped"
      },
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTg2k3WOwoTfhglp9E1U70MyXZ-EtcGnMZ28GheGxc_QqU9dMIcn8UA5xmvjIKCWYdrJmWxBp4vu_4IIk7TUdpRJXAwABDf9PU3DqX3w&s=10",
        title: "Shih Tzu",
        description: "Shih Tzu de tamaño pequeño y pelaje abundante.",
        alt: "Perro raza Shih Tzu sentado"
      },
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfX05AiGFkp1hwNXp58RF2XwdHM61GFYWtFCiYNdrRhYPBrueWbWsSVqlmLJ3tuFEONepTWyyzu_l9BtmaGmMHGRn5xodxJyNb6Zda_w&s=10",
        title: "Shiba Inu",
        description: "Shiba Inu con postura alerta y orejas erguidas.",
        alt: "Perro raza Shiba Inu al aire libre"
      },
      {
        src: "https://nutrisourcepetfoods.com/wp-content/uploads/2020/03/shutterstock_67901620-1000x600sfw-1.jpg",
        title: "Gato",
        description: "Gato doméstico recostado en interior.",
        alt: "Gato de color claro descansando"
      }
    ];
  }

  render() {
    return html`
      <div class="gallery">
        ${this.elements.map(element => html`
          <my-card
            src="${element.src}"
            title="${element.title}"
            description="${element.description}">
          </my-card>
        `)}
      </div>
    `;
  }
}

customElements.define('gallery-page', GalleryPage);