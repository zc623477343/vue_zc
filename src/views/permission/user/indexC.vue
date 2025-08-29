<template>
  <div class="content">
    <h3>user_indexC</h3>
    <button @click="getUser">get请求</button>
    <button @click="postUser">post请求</button>
    <button @click="putUser">put请求</button>
    <button @click="deleteUser">delete请求</button>
  </div>
</template>


<script setup lang="ts">
import axios from 'axios';
  const userAxios = axios.create({
    baseURL : 'http://127.0.0.1:8000/permission/user/',
    timeout : 3000,
  })

  function getUser (){
    userAxios.request({
      method : 'GET',
    }).then(response=>{
      console.log(response)
    })
  };

  function postUser (){
    userAxios({
      method : 'POST',
      data : {
        name : 'zdgg'
      }
    }).then(response=>{
      console.log(response.data)
    })
  }

  function putUser (){
    userAxios({
      method : 'PUT',
      url : '3/',
      data : {
        name : 'zdgg5'
      }
    }).then(response=>{
      console.log(response.data)
    })
  }

  function deleteUser (){
    userAxios({
      method : 'DELETE',
      url : '3/',
    }).then(response=>{
      console.log(response.data)
    })
  }
</script>

<style>
</style>
