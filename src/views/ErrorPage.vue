<template>
  <div class="error-page">
      <button >退出登录</button>
      <button v-if="Number(route.params.code) !== 403" @click="router.push('/')">返回首页1</button>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
const route = useRoute();
const router = useRouter();
</script>

<style>
</style>
