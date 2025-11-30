<template>
  <transition name="fade">
    <div
      v-if="isOpen"
      class="fixed z-20 inset-0 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
    >
      <!-- Fondo oscuro -->
      <div
        class="fixed inset-0 bg-gray-900 opacity-75"
        @click="cancel"
      ></div>

      <div
        class="flex items-center justify-center min-h-screen px-4 text-center"
      >
        <!-- Contenedor del modal -->
        <div
          class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
        >
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <!-- Icono -->
              <div
                class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10"
              >
                <svg
                  class="h-6 w-6 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>

              <!-- Texto -->
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                <h3
                  id="delete-title"
                  class="text-lg leading-6 font-medium text-gray-900"
                >
                  Confirmar eliminación
                </h3>

                <div class="mt-2">
                  <p class="text-sm text-gray-600">
                    ¿Seguro que quieres eliminar
                    <span class="font-bold text-gray-900">"{{ pointName }}"</span>?
                  </p>
                  <p class="text-sm text-red-600 mt-2">
                    Esta acción no se puede deshacer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Botones -->
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              @click="confirm"
              type="button"
              class="w-full flex justify-center items-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:ml-3 sm:w-auto"
            >
              Eliminar
            </button>

            <button
              @click="cancel"
              type="button"
              class="mt-3 w-full flex justify-center items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "DeleteConfirmModal",
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
    pointName: {
      type: String,
      required: true,
    },
  },
  mounted() {
    window.addEventListener("keydown", this.handleKey);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKey);
  },
  watch: {
    isOpen(val) {
      if (val) {
        this.$nextTick(() => {
          this.$refs.cancelBtn?.focus();
        });
      }
    },
  },
  methods: {
    confirm() {
      this.$emit("confirm");
    },
    cancel() {
      this.$emit("cancel");
    },
    handleKey(e) {
      if (e.key === "Escape" && this.isOpen) this.cancel();
    },
  },
};
</script>

<style scoped>
/* Transición del modal */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.97);
}
</style>
