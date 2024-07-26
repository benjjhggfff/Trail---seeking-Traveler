// out.vue
<template>
  <view class="container">
    <!-- 页面内容 -->
	<view class="" v-html="htmlContent">
		
	</view>
   
  </view>
</template>

<script>
export default {
  data() {
    return {
      htmlContent: '' // 用于存储HTML内容
    };
  },
  onLoad(options) {
    // 从查询参数中获取HTML内容
    if (options.htmlContent) {
      this.htmlContent = decodeURIComponent(options.htmlContent);
    }
  }
};
</script>

<style scoped>
.container {
  /* 页面样式 */
}
</style>
