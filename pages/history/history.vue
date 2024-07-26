<template>
	<view>
		<scroll-view scroll-x class=" nav text-center" style="margin-top: 60rpx;">
			<view class="cu-item" :class="0==TabCur?'text-white cur':''" @tap="tabSelect" data-id="0">
				<text class="cuIcon-group" style="font-size: 50rpx;"></text> 活动
			</view>
			<view class="cu-item" :class="1==TabCur?'text-white cur':''" @tap="tabSelect" data-id="1" style="margin-left: 80rpx;">
				<text class="cuIcon-news" style="font-size: 50rpx;"></text> 游记
			</view>
			<view class="cu-item" :class="2==TabCur?'text-white cur':''" @tap="tabSelect" data-id="2" style="margin-left: 80rpx;">
				<text class="cuIcon-camerafill" style="font-size: 50rpx;" ></text> vlog
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				TabCur: 0,
				
			};
		},
		methods: {
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			}
		}
	}
</script>

<style lang="scss">
.cur{ 
	color: lightsteelblue;
	margin-left: 60rpx;
}
.cu-item{ 
	
}

</style>
