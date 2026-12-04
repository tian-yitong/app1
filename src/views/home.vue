<template>
  <div>
    <span>这是home页面</span>
    <div @click="toOpen('about')">关于</div>
    <div @click="toOpen('link')">联系</div>
    <button @click="query">请求后台测试</button>
     <router-view></router-view>
  </div>
</template>

<script>
import axios from 'axios'
export default {
    data() {
        return {

        }
    },
    methods: {
        query(){
            axios.get("/api/hello").then(res=>{
                console.log(res)
            })

        },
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