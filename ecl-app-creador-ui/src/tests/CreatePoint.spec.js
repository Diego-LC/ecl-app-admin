import { mount } from '@vue/test-utils';
import CreatePoint from '../views/CreatePoint.vue';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('CreatePoint.vue', () => {
  let apiService;
  let mapService;

  beforeEach(() => {
    vi.resetAllMocks();

    apiService = {
      post: vi.fn(() => Promise.resolve({ data: {} })),
    };
    mapService = {
      initializeMap: vi.fn(),
      addDraggableMarker: vi.fn(() => ({ on: vi.fn() })),
    };
  });

  const mountComponent = () => {
    return mount(CreatePoint, {
      global: {
        stubs: {
          'router-link': true,
          'Navbar': true,
        },
        provide: {
          apiService,
          mapService,
        },
      },
    });
  };

  it('should call apiService.post on form submission', async () => {
    const wrapper = mountComponent();

    await wrapper.find('#name').setValue('Test Point');
    await wrapper.find('#description').setValue('Test Description');
    await wrapper.find('form').trigger('submit.prevent');

    expect(apiService.post).toHaveBeenCalled();
  });
});
