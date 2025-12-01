<template>
  <nav class="bg-customYellow-default p-4">
    <div class="container mx-auto flex justify-between items-center">
      <div class="text-white text-2xl font-bold">Emergencias Chile</div>

      <!-- Mobile Menu Button -->
      <button
        @click="toggleMenu"
        class="block lg:hidden text-white focus:outline-none"
      >
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16m-7 6h7"
          ></path>
        </svg>
      </button>

      <!-- Desktop Menu -->
      <div class="hidden lg:flex lg:items-center lg:space-x-4">
        <a
          href="/admin/"
          class="text-white hover:bg-customYellow-lighter px-3 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Admin
        </a>
        <a
          href="/creador/"
          class="text-white bg-customYellow-lighter hover:bg-customYellow-lighter px-3 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Creador
        </a>
        <a
          href="/"
          class="text-white hover:bg-customYellow-lighter px-3 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Voluntario
        </a>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div
      :class="{ hidden: !isMenuOpen, block: isMenuOpen }"
      class="fixed inset-0 bg-customYellow-darkest bg-opacity-95 flex flex-col items-center justify-center z-50 lg:hidden"
    >
      <button @click="toggleMenu" class="absolute top-4 right-4 text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-6 h-6"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18 18 6M6 6l12 12"
          />
        </svg>
      </button>

      <a
        href="/admin/"
        class="block text-white hover:bg-customYellow-lighter px-3 py-2 rounded-md text-2xl font-medium mb-4 transition-colors"
      >
        Admin
      </a>
      <a
        href="/creador/"
        class="block text-white bg-customYellow-lighter hover:bg-customYellow-lighter px-3 py-2 rounded-md text-2xl font-medium mb-4 transition-colors"
      >
        Creador
      </a>
      <a
        href="/"
        class="block text-white hover:bg-customYellow-lighter px-3 py-2 rounded-md text-2xl font-medium transition-colors"
      >
        Voluntario
      </a>
    </div>
  </nav>
</template>

<script>
export default {
  name: "PublicNavbar",
  data() {
    return {
      isMenuOpen: false,
    };
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
      if (this.isMenuOpen) {
        document.body.classList.add("no-scroll");
      } else {
        document.body.classList.remove("no-scroll");
      }
    },
  },
};
</script>

<style scoped>
.no-scroll {
  overflow: hidden;
}
</style>
