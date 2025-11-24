import { mount } from '@vue/test-utils';
import CreatePoint from '../views/CreatePoint.vue';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { MapConfig } from '../config/MapConfig.js';

describe('CreatePoint.vue', () => {
  let apiService;
  let mapService;
  let authService;

  beforeEach(() => {
    vi.resetAllMocks();

    apiService = {
      post: vi.fn(() => Promise.resolve({ data: {} })),
    };
    mapService = {
      initializeMap: vi.fn(() => ({})), // Return a mock map object
      addDraggableMarker: vi.fn(() => ({ on: vi.fn() })),
    };
    authService = {
      getUser: vi.fn(),
    };
  });

  const mountComponent = (stubs = {}) => {
    return mount(CreatePoint, {
      global: {
        stubs: {
          'router-link': true,
          'Navbar': true,
          ...stubs,
        },
        provide: {
          apiService,
          mapService,
          authService,
        },
      },
    });
  };

  it('calls initMap on mounted', () => {
    const spy = vi.spyOn(CreatePoint.methods, 'initMap');
    mountComponent();
    expect(spy).toHaveBeenCalled();
  });

  it('initMap calls mapService with correct parameters', () => {
    const wrapper = mountComponent();
    // We don't need to call initMap manually, mounted does it.
    expect(mapService.initializeMap).toHaveBeenCalledWith('map', MapConfig.DEFAULT_COORDINATES, MapConfig.DEFAULT_MAP_ZOOM);
    expect(mapService.addDraggableMarker).toHaveBeenCalled();
  });

  it('should call apiService.post with correct form data on submission', async () => {
    const wrapper = mountComponent();

    const name = 'Test Point';
    const description = 'Test Description';

    await wrapper.find('#name').setValue(name);
    await wrapper.find('#description').setValue(description);
    await wrapper.find('form').trigger('submit.prevent');

    expect(apiService.post).toHaveBeenCalled();
    const formData = apiService.post.mock.calls[0][1];
    expect(formData).toBeInstanceOf(FormData);
    expect(formData.get('name')).toBe(name);
    expect(formData.get('description')).toBe(description);
  });
});
