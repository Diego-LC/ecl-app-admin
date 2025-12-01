import { mount } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Home from '../views/Home.vue';
import logger from '../utils/logger.js';

// Mock logger
vi.mock('../utils/logger.js', () => ({
  default: {
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

// Mocks de componentes hijos y servicios
const mockApiService = {
  get: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
};

const mockMapService = {
  initializeMap: vi.fn(),
  addDraggableMarker: vi.fn(),
};

const EditPointModal = {
  template: '<div class="mock-edit-modal"></div>',
  props: ['editForm'],
};

const Navbar = {
  template: '<nav></nav>',
};

// Datos de prueba
const mockMaps = [
  {
    _id: '1', name: 'Punto 1',
    description: 'Desc 1', coordinates: [1, 1],
    resources: ['agua'],
  },
  {
    _id: '2', name: 'Punto 2',
    description: 'Desc 2', coordinates: [2, 2],
    resources: ['comida'],
  },
];

const mountComponent = () => {
  return mount(Home, {
    global: {
      provide: {
        apiService: mockApiService,
        mapService: mockMapService,
      },
      stubs: {
        EditPointModal,
        Navbar,
      },
    },
  });
};

describe('Home.vue', () => {
  beforeEach(() => {
    // Limpiar mocks antes de cada prueba
    vi.clearAllMocks();
    // Mock de la respuesta exitosa por defecto
    mockApiService.get.mockResolvedValue(JSON.parse(JSON.stringify(mockMaps)));
  });

  it('debe obtener y mostrar los puntos de acopio al montarse', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick(); // Esperar a fetchData
    await wrapper.vm.$nextTick(); // Esperar al nextTick dentro de fetchData

    expect(mockApiService.get).toHaveBeenCalledWith('/api/maps');
    expect(wrapper.vm.maps.length).toBe(2);
    expect(wrapper.text()).toContain('Punto 1');
    expect(wrapper.text()).toContain('Punto 2');
  });

  it('debe activar el modo de edición al hacer clic en Editar', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    const editButton = wrapper.find('button.btn-primary');
    await editButton.trigger('click');

    expect(wrapper.vm.editingIndex).toBe(0);
    expect(wrapper.vm.editForm.name).toBe('Punto 1');
  });

  it('debe abrir el modal de confirmación al hacer clic en Borrar', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    const deleteButton = wrapper.find('button.btn-custom');
    await deleteButton.trigger('click');

    expect(wrapper.vm.deleteConfirmOpen).toBe(true);
    expect(wrapper.vm.pointToDelete).toEqual(expect.objectContaining({ _id: '1', name: 'Punto 1' }));
  });

  it('debe llamar a la API de borrado al confirmar la eliminación', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Setup for deletion
    wrapper.vm.pointToDelete = { _id: '1', name: 'Punto 1', index: 0 };
    wrapper.vm.deleteConfirmOpen = true;

    mockApiService.delete.mockResolvedValue({}); // Simular borrado exitoso

    await wrapper.vm.confirmDelete();

    expect(mockApiService.delete).toHaveBeenCalledWith('/api/maps/1');
    expect(wrapper.vm.maps.length).toBe(1);
    expect(wrapper.vm.deleteConfirmOpen).toBe(false);
    expect(wrapper.vm.pointToDelete).toBe(null);
  });

  it('debe cerrar el modal al cancelar la eliminación', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Setup
    wrapper.vm.pointToDelete = { _id: '1', name: 'Punto 1', index: 0 };
    wrapper.vm.deleteConfirmOpen = true;

    wrapper.vm.cancelDelete();

    expect(wrapper.vm.deleteConfirmOpen).toBe(false);
    expect(wrapper.vm.pointToDelete).toBe(null);
    expect(mockApiService.delete).not.toHaveBeenCalled();
  });

  it('debe llamar a la API de actualización cuando el modal emite el evento updateMap', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Activar modo edición primero
    wrapper.vm.editMap(0);
    await wrapper.vm.$nextTick();

    const updatedData = { ...wrapper.vm.editForm, name: 'Punto 1 Modificado' };
    mockApiService.put.mockResolvedValue({ data: updatedData });

    await wrapper.vm.updateMap(updatedData);
    await wrapper.vm.$nextTick();

    expect(mockApiService.put).toHaveBeenCalledWith('/api/maps/1', expect.any(Object));
    expect(wrapper.vm.maps[0].name).toBe('Punto 1 Modificado');
  });

  it('debe manejar un error al obtener los datos', async () => {
    mockApiService.get.mockRejectedValue(new Error('Fallo de red'));

    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.maps.length).toBe(0);
    expect(logger.error).toHaveBeenCalledWith('Error al obtener los puntos de acopio:', expect.any(Error));
  });

  it('debe manejar un error al actualizar un punto', async () => {
    mockApiService.put.mockRejectedValue(new Error('Error de actualización'));

    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    wrapper.vm.editMap(0);
    await wrapper.vm.updateMap({ ...wrapper.vm.editForm });

    expect(logger.error).toHaveBeenCalledWith('Error al actualizar el punto de acopio:', expect.any(Error));
  });

  it('debe manejar un error al borrar un punto', async () => {
    mockApiService.delete.mockRejectedValue(new Error('Error de borrado'));

    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Setup
    wrapper.vm.pointToDelete = { _id: '1', name: 'Punto 1', index: 0 };
    wrapper.vm.deleteConfirmOpen = true;

    await wrapper.vm.confirmDelete();

    expect(logger.error).toHaveBeenCalledWith('Error al eliminar el punto de acopio:', expect.any(Error));
    expect(wrapper.vm.deleteConfirmOpen).toBe(false);
    expect(wrapper.vm.pointToDelete).toBe(null);
  });

  it('no debe hacer nada en initMaps si el elemento del mapa no existe', async () => {
    // Espiar document.getElementById y hacer que devuelva null
    const getElementByIdSpy = vi.spyOn(document, 'getElementById').mockReturnValue(null);
    
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // initializeMap no debería haber sido llamado
    expect(mockMapService.initializeMap).not.toHaveBeenCalled();
    getElementByIdSpy.mockRestore();
  });

  it('debe manejar instancias de mapa nulas en cancelEdit', async () => {
    const wrapper = mountComponent();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Forzar una instancia nula
    wrapper.vm.mapInstances = [null, { remove: vi.fn() }];
    wrapper.vm.cancelEdit();

    // Verificar que no se lance un error y que fetchData sea llamado
    expect(mockApiService.get).toHaveBeenCalledTimes(2); // Una del mounted, otra del cancelEdit
  });
});
