import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import Navbar from '../components/navbar/Navbar.vue';

// Mock del router para evitar errores con <router-link>
const mockRouter = {
  push: vi.fn(),
};

const createMockAuthService = (isLoggedIn, user) => ({
  isAuthenticated: vi.fn(() => isLoggedIn), // Corregido de isLoggedIn a isAuthenticated
  getUser: vi.fn(() => user),
  logout: vi.fn(() => {
    // Simula el comportamiento de logout si es necesario
    mockRouter.push('/login');
  }),
});

const mountComponent = (authService) => {
  return mount(Navbar, {
    global: {
      provide: {
        authService: authService,
      },
      mocks: {
        $router: mockRouter,
        $route: { path: '/fake-path' } // Añadido para simular la ruta actual
      },
      stubs: {
        'router-link': {
          template: '<a><slot /></a>',
        },
      },
    },
  });
};

describe('Navbar.vue', () => {
  describe('cuando el usuario no está autenticado', () => {
    it('debe mostrar los enlaces de Iniciar Sesión y Registrarse', () => {
      const authService = createMockAuthService(false, null);
      const wrapper = mountComponent(authService);

      expect(wrapper.text()).toContain('Iniciar Sesión');
      expect(wrapper.text()).toContain('Registrarse');
      expect(wrapper.text()).not.toContain('Cerrar Sesión');
    });

    it('debe mostrar el menú móvil para un usuario no autenticado', async () => {
      const authService = createMockAuthService(false, null);
      const wrapper = mountComponent(authService);

      const menuToggleButton = wrapper.find('button.lg\\:hidden');
      await menuToggleButton.trigger('click');

      const mobileMenu = wrapper.find('.fixed.inset-0'); // Selector más simple y robusto
      expect(mobileMenu.text()).toContain('Iniciar Sesión');
      expect(mobileMenu.text()).toContain('Registrarse');
    });
  });

  describe('cuando el usuario está autenticado', () => {
    const user = { name: 'Usuario de Prueba' };
    const authService = createMockAuthService(true, user);

    it('debe mostrar el nombre del usuario y el botón de Cerrar Sesión', async () => { // Convertido a async
      const wrapper = mountComponent(authService);

      await wrapper.vm.$nextTick(); // Esperar a que el DOM se actualice después del mounted hook

      expect(wrapper.text()).toContain('Usuario de Prueba');
      expect(wrapper.text()).toContain('Cerrar sesión');
      expect(wrapper.text()).not.toContain('Iniciar Sesión');
    });

    it('debe llamar al método logout del authService al hacer clic en Cerrar Sesión', async () => {
      const wrapper = mountComponent(authService);
      
      const logoutButton = wrapper.find('button[aria-label="logout-button"]');
      await logoutButton.trigger('click');

      expect(authService.logout).toHaveBeenCalledTimes(1);
      expect(mockRouter.push).toHaveBeenCalledWith('/login');
    });

    it('debe mostrar y ocultar el menú móvil al hacer clic en el botón de menú', async () => {
      const wrapper = mountComponent(authService);
      const menuToggleButton = wrapper.find('button.lg\\:hidden'); // Selector para el botón de menú móvil

      // El menú debe estar oculto inicialmente
      expect(wrapper.vm.isMenuOpen).toBe(false);

      // Primer clic: abre el menú
      await menuToggleButton.trigger('click');
      expect(wrapper.vm.isMenuOpen).toBe(true);

      // Segundo clic: cierra el menú
      await menuToggleButton.trigger('click');
      expect(wrapper.vm.isMenuOpen).toBe(false);
    });
  });
});
