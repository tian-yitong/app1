// const { defineConfig } = require('@vue/cli-service')
// const { name } = require('./package.json')
// module.exports = defineConfig({
//   devServer: {
//     port: 8080, // 运行端口号
//     headers: {
//       'Access-Control-Allow-Origin': '*' // 防止加载时跨域
//     }
//   },
  
//   transpileDependencies: true,
//   lintOnSave: false,
//   configureWebpack: {
//     output: {
//       library: `${name}_[name]`,
//       chunkLoadingGlobal: `webpackJsonp_${name}`
//       // filename: 'app1.umd.js',         // 输出文件名
//       // library: 'App1',                 // 全局变量名（UMD 模块会挂载到 window 下）
//       // libraryTarget: 'umd',            // 打包格式为 UMD
//       // globalObject: 'this'             // 支持 Node.js 和浏览器环境
//       //  filename: 'js/[name].[contenthash:8].js',        // 主入口文件
//       // chunkFilename: 'js/[name].[contenthash:8].js'   // 动态导入的代码块文件
//     },
//     //  externals: {
//     //   vue: 'Vue' // 将 Vue 设置为外部依赖，避免打包进最终文件
//     // }
//   },
//    // 如果是库模式，启用 lib 配置（可选）
//   // css: { extract: false }, // 避免 CSS 被提取为单独文件
//   // chainWebpack: config => {
//   //   config.optimization.delete('splitChunks'); // 禁用代码分割
//   // }
// })
const { name } = require('./package.json')
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  // publicPath: process.env.NODE_ENV==='production'?'/app1/':'/', // 打包相对路径
  publicPath:'/', // 打包相对路径
  lintOnSave: false,
  devServer: {
    port: 8080, // 运行端口号
    headers: {
      'Access-Control-Allow-Origin': '*' // 防止加载时跨域
    },
    proxy:{
      "/api":{
        target: "http://59.110.69.64",
        changeOrigin: true
      }
    }
  },
  chainWebpack: config => config.resolve.symlinks(false),
  configureWebpack: {
    // output: {
    //   library: `${name}-[name]`,
    //   libraryTarget: 'umd', // 把微应用打包成 umd 库格式
    //   // webpack5.0以上版本使用如下字段
    //   chunkLoadingGlobal: `webpackJsonp_${name}`
    // },
    // plugins: [
    //   new ModuleFederationPlugin({
    //     name: 'projectB', // 远程应用的名称
    //     filename: 'remoteEntry.js', // 远程入口文件名
    //     exposes: {
    //       './B1': './src/views/about.vue',
    //     },
    //     shared: {
    //       vue: { singleton: true }, // 共享 Vue 实例
    //       'vue-router': { singleton: true } // 如果使用了 vue-router
    //     }
    //   })
    // ]
  }
   
}