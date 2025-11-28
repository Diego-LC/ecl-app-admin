import { reactive } from 'vue';

export const notificationState = reactive({
  message: '',
  type: 'info', // 'info', 'success', 'warning', 'error'
  visible: false,
  timeout: null
});

export function showNotification(message, type = 'info', duration = 3000) {
  notificationState.message = message;
  notificationState.type = type;
  notificationState.visible = true;

  if (notificationState.timeout) {
    clearTimeout(notificationState.timeout);
  }

  notificationState.timeout = setTimeout(() => {
    notificationState.visible = false;
  }, duration);
}
