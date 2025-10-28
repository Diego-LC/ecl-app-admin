import { mount } from '@vue/test-utils';
import CreatePoint from '../views/CreatePoint.vue';
import { vi, describe, it, expect } from 'vitest';

// Mock axios
vi.mock('axios', () => {
  return {
    default: {
      post: vi.fn(() => Promise.resolve({ data: {} })),
    },
  };
});

describe('CreatePoint.vue', () => {
  it('should call axios.post on form submission', async () => {
    const wrapper = mount(CreatePoint, {
      global: {
        stubs: {
          'router-link': true,
          'Navbar': true
        },
      },
    });

    await wrapper.find('#name').setValue('Test Point');
    await wrapper.find('#description').setValue('Test Description');
    await wrapper.find('form').trigger('submit.prevent');

    const axios = require('axios');
    expect(axios.default.post).toHaveBeenCalled();
  });
});
