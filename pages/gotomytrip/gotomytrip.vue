<template>
	<view>
	<view class="" style="background-color: #fff;width: 760rpx;height: 100rpx; margin-left: 0rpx;">
		<view class="lookfor" style="border: darkgrey solid 1rpx;margin-left: 25rpx;">
			
		  <view class="img" style="margin-left: 10rpx;" >
		  	
			<input type="text" @input="autoSearch"  placeholder="搜索"  v-model="value"  style="margin-left: 10rpx; ">
		  </view>
		  <navigator :url=" '/pages/lookresult/lookresult?value='+value">
			  <image src="../../static/images/搜索.png" mode="" style="height: 80rpx; width: 80rpx; margin-left: 600rpx;margin-top: -10rpx;"></image>
		  </navigator>
			
				
		</view>
	</view>
	
		<view class="VerticalBox" >
			<scroll-view class="VerticalNav nav" scroll-y scroll-with-animation :scroll-top="verticalNavTop"  style="height: 1200rpx;width: 200rpx;">
				<view class="cu-item" :class="index==tabCur?'text-blue cur':''" v-for="(item,index) in list" :key="index" @tap="TabSelect"
				 :data-id="index">
					Tab-{{item.name}}
				</view>
			</scroll-view>
			
		<view class="" style="display: flex; flex-wrap: wrap; margin-left: 20rpx;width: 700rpx;height: 200rpx;">
			<view class="" v-for="(item,index) in 5" :key="index" style="width: 50%;height: 100%;margin-top: 16rpx;">
				<view class="" style="margin-left: 0rpx; margin-top: 0rpx; width: calc(96% - 0rpx);height: 100%;margin-top: -20rpx;">
				    <image src="../../static/images/桂林.jpg" mode="" style="width: 100%; height: 100%; border-radius: 15rpx;margin-top: 30rpx;"></image>
				</view>
			</view>
		 
		
		    <!-- 在这里添加更多的图片循环 -->
			
		</view>

				
			</view>
				
			
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list: [],
				tabCur: 0,
				mainCur: 0,
				verticalNavTop: 0,
				load: true
			};
		},
		onLoad() {
			uni.showLoading({
				title: '加载中...',
				mask: true
			});
			let list = [{}];
			for (let i = 0; i < 13; i++) {
				list[i] = {};
				list[i].name = String.fromCharCode(65 + i);
				list[i].id = i;
			}
			this.list = list;
			this.listCur = list[0];
		},
		onReady() {
			uni.hideLoading()
		},
		methods: {
			TabSelect(e) {
				this.tabCur = e.currentTarget.dataset.id;
				this.mainCur = e.currentTarget.dataset.id;
				this.verticalNavTop = (e.currentTarget.dataset.id - 1) * 50
			},
			VerticalMain(e) {
				// #ifdef MP-ALIPAY
				   return false  //支付宝小程序暂时不支持双向联动 
				// #endif
				let that = this;
				let tabHeight = 0;
				if (this.load) {
					for (let i = 0; i < this.list.length; i++) {
						let view = uni.createSelectorQuery().select("#main-" + this.list[i].id);
						view.fields({
							size: true
						}, data => {
							this.list[i].top = tabHeight;
							tabHeight = tabHeight + data.height;
							this.list[i].bottom = tabHeight;
						}).exec();
					}
					this.load = false
				}
				let scrollTop = e.detail.scrollTop + 10;
				for (let i = 0; i < this.list.length; i++) {
					if (scrollTop > this.list[i].top && scrollTop < this.list[i].bottom) {
						this.verticalNavTop = (this.list[i].id - 1) * 50
						this.tabCur = this.list[i].id
						console.log(scrollTop)
						return false
					}
				}
			}
		},
	}
</script>

<style>
	.fixed {
		position: fixed;
		z-index: 99;
	}

	.VerticalNav.nav {
		width: 200upx;
		white-space: initial;
	}

	.VerticalNav.nav .cu-item {
		width: 100%;
		text-align: center;
		background-color: #fff;
		margin: 0;
		border: none;
		height: 50px;
		position: relative;
	}

	.VerticalNav.nav .cu-item.cur {
		background-color: #f1f1f1;
	}

	.VerticalNav.nav .cu-item.cur::after {
		content: "";
		width: 8upx;
		height: 30upx;
		border-radius: 10upx 0 0 10upx;
		position: absolute;
		background-color: currentColor;
		top: 0;
		right: 0upx;
		bottom: 0;
		margin: auto;
	}

	.VerticalBox {
		display: flex;
		height: 900rpx;
		
	}

	.VerticalMain {
		background-color: #f1f1f1;
		flex: 1;
	}
	
	
	
		.lookfor{ 
	
		position: absolute;
		top: 15rpx;
	      
		background-color: #fff;
		border-radius: 50rpx;
		margin-left: 30rpx;
		height:60rpx;
		width:600rpx;
			
	}
	    .lookfor input { 
			position: absolute;
			top: 15rpx;
		
		
			
		
		}
		.img image {
			margin-left: 640rpx;
			margin-top: 6rpx;
			width: 50rpx;
			height: 50rpx;
			
		}
</style>
