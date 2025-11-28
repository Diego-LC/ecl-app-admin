<template>
  <transition name="toast">
    <div v-if="notificationState.visible" :class="['fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-white font-medium flex items-center space-x-2', typeClass]">
      <span>{{ notificationState.message }}</span>
      <button @click="close" class="ml-4 focus:outline-none hover:text-gray-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
  </transition>
</template>

<script>
import { notificationState } from '../../utils/notification.js';

export default {
  name: 'Toast',
  setup() {
    return { notificationState };
  },
  computed: {
    typeClass() {
      switch (this.notificationState.type) {
        case 'success':
          return 'bg-green-500';
        case 'error':
          return 'bg-red-500';
        case 'warning':
          return 'bg-yellow-500';
        default:
          return 'bg-blue-500';
      }
    }
  },
  methods: {
    close() {
      notificationState.visible = false;
    }
  }
};
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
