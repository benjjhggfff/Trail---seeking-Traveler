import App from './App'
import moveableVue from './components/moveable.vue'
import axios from 'axios';
// 地图
import amapFile from "@/amap-wx.130.js"
// 登录
import cloudAPI from './common/cloudAPI.js';
Vue.prototype.$cloudAPI= cloudAPI
	


// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif