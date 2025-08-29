<template>
   <div class="navigate">
    <RouterLink to="/default" active-class="active">首页</RouterLink>
    <RouterLink :to="{name:'permissionUser'}" active-class="active">用户</RouterLink>
    <RouterLink :to="{path:'/permission/role'}" active-class="active">角色</RouterLink>
  </div>

  <div class="content">
    <RouterView></RouterView>
  </div>
</template>


<script setup lang="ts">

</script>

<style>
</style>
