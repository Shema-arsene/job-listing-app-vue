<script setup>
import { useRoute, RouterLink } from "vue-router"
</script>

<template>
  <section>
    <div class="container m-auto py-6 px-6 flex items-center gap-2">
      <RouterLink
        to="/jobs"
        class="text-green-500 hover:text-green-600 flex items-center"
      >
        <i class="pi pi-arrow-left mr-2 block"></i>
        <span> Back to Job Listings </span>
      </RouterLink>
    </div>
  </section>
</template>
