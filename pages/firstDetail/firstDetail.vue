<template>
	<view>
		<pubu ref='waterfall' :list='requiredData' :user='alluer'></pubu>
	</view>
</template>

<script>
	import pubu from '@/components/TPlus-waterfall/TPlus-waterfall.vue';
	export default {
		components: {

			pubu

		},
		data() {
			return {
				type: '',
				latitude: '',
				longitude: ' ',
				content: [],
				nav: [],

				requiredData: [],
				imgArr: [], // 存放模拟加载的数据,
				scondnav: [],
				Token: ' ',
				alluer: []
			};
		},
		onLoad(e) {

			console.log(e);

			uni.setNavigationBarTitle({
				title: e.Name
			})
			// 获取游记
			uni.request({
				url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getDiffTypeArticle?style=' +
					e.style,
				success: (res) => {
					console.log(res);
					this.requiredData = res.data.articles.data
					this.alluer = res.data.user
				}
			})
			setTimeout(() => {
				this.list = this.requiredData;

			}, 500)

		},
		methods: {

		}
	}
</script>

<style lang="scss">
	.row-item image {

		margin-top: 90rpx;
		display: flex;
		margin-left: 78rpx;
		width: 70rpx;
		height: 70rpx;
		flex-direction: column;
	}



	.img image {
		margin-left: 620rpx;
		margin-top: 2rpx;
		width: 60rpx;
		height: 60rpx;

	}

	.row-item {

		flex: 1 1 30%;
		text-align: center;
		margin-top: -80rpx;
		//每个元素宽度占比父类的三分之一
		height: 130rpx;
		line-height: 40rpx;


	}


	.row-parent {
		background: #F5F5F5;
		margin-left: 30rpx;
		margin-top: 160rpx;


		width: 700upx;
		height: 250upx;
		display: flex;
		flex-direction: row; //设置布局方向为水平
		flex-wrap: wrap;
		border-radius: 15rpx;

	}

	page {}

	// 搜索


	.lookfor {

		position: absolute;
		top: 15rpx;

		border-radius: 50rpx;
		margin-left: 30rpx;
		height: 56rpx;
		background-color: #fff;
		width: 680rpx;

	}

	.lookfor input {
		position: absolute;
		top: 8rpx;

		margin-left: 15rpx;
		width: 600rpx;
		border-radius: 15rpx;



	}
</style>