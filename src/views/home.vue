<template>
  <div>
    <span>这是home页面</span>
    <div @click="toOpen('about')">关于</div>
    <div @click="toOpen('link')">联系</div>
     <router-view></router-view>
  </div>
</template>

<script>
export default {
    data() {
        return {

        }
    },
    methods: {
        toOpen(name) {
            this.$router.push({
                name: name
            })
        }
    }

}
</script>

<style>

</style>