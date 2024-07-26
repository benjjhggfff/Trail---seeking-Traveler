<template>
	<view>
		
		<view class="cu-list menu-avatar" v-for="(item,index) in 5" :key="index" style="margin-top: 2rpx;">
	<view class="cu-item">
		<view class="cu-avatar round lg" style="background-image:url(https://ossweb-img.qq.com/images/lol/img/champion/Taric.png);">
			
		</view>
		<view class="content">
			<view class="text-grey">
				<view class="text-cut">瓦洛兰之盾-塔里克</view>
				
			</view>
			<view class="text-gray text-sm flex">
				<view class="text-cut">
					赞了你
				</view>
			</view>
		</view>
		<view class="action">
			<button plain="" style="width: 120rpx; height: 50rpx; text-align:c; margin-left: -20rpx;border-radius: 25rpx; " size="mini">关注</button>
		</view>
	</view>
	</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		}
	}
</script>

<style lang="scss">
page{ 
	background-color: #fff;
}
</style>

