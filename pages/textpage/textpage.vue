<template>
  <view class="page">
    <!-- 抽屉触发按钮 -->
    <button @click="isDrawerShow = true">打开抽屉</button>
    
    <!-- 抽屉容器 -->
    <view class="drawer" :class="{ 'show': isDrawerShow }">
      <!-- 内容容器，允许滚动 -->
      <view class="drawer-content" @click.stop>
        <!-- 抽屉内容，可以放置很多元素 -->
        <!-- 这里的内容可以很多，超出部分可以滚动显示 -->
        <view v-for="(item, index) in list" :key="index">
          {{ item.content }}
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isDrawerShow: false,
      list: Array.from({ length: 100 }, (_, i) => ({
        content: `这是第 ${i + 1} 条内容`
      }))
    };
  }
};
</script>

<style scoped>
.page {
  position: relative;
  height: 100vh; /* 确保页面占满视口高度 */
  overflow: hidden; /* 防止抽屉内容滚动时页面整体滚动 */
}

.drawer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  top: unset;
  height: 60vh; /* 抽屉高度设置为视口高度的60% */
  background-color: rgba(0, 0, 0, 0.5);
  transition: transform 0.3s;
  transform: translateY(100%);
}

.drawer.show {
  transform: translateY(0);
}

.drawer-content {
  height: calc(100% - 20px); /* 减去边框或内边距的高度 */
  overflow-y: auto; /* 允许垂直滚动 */
  background-color: #FFFFFF;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  padding: 10px; /* 内边距 */
  box-sizing: border-box; /* 边框计算在宽度和高度内 */
}
</style>
