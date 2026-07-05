<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style>
  html, body, #app {
  height: 100%;
  width: 100%;
  margin: 0;
  overflow: hidden !important;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: #e9ebee;
}
</style>
