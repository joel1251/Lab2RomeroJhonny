import {Router} from '@vaadin/router';

const outlet = document.getElementById('app');

const router = new Router(outlet);

router.setRoutes([
    {
        path : '/',
        component : 'home-page'

    },
    {
        path : '/gallery',
        component : 'gallery-page'

    },
    {
        path : '/acerca',
        component : 'acerca-page'

    },
    {
        path : '/contacto',
        component : 'contacto-page'

    },
    {
        path : '/direction',
        component : 'direction-page'

    },
    {
        path : "(.*)",
        redirect : "/"

    }

]);

// Manejador para rutas con hash
function handleHashRoute() {
  const hash = window.location.hash.slice(1) || '/';
  router.render(hash);
}

// Navegar a la ruta al cargar
handleHashRoute();

// Escuchar cambios de hash
window.addEventListener('hashchange', handleHashRoute);

export {router};