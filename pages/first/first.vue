<template>
	<view class="container">
		<view class="box1">

			<view class="lookfor" @click="lookfor()">

				<view class="img">
					<image src="../../static/images/搜索.png" mode=""></image>
					<input type="text" placeholder="搜索">
				</view>


			</view>
			<view class="row-parent">
				<view class="row-item " v-for="(item,index) in navclass" :key="index" @click="firstDetaill"
					:data-index="index" :data-name="item.classname">

					<image :src="item.icon.url" mode=""></image>
					<text>{{item.classname}}</text>

				</view>

			</view>

		</view>

		<view class="box2">
			<view class="recommend">推荐</view>

			<!-- 	<scroll-view scroll-x class="bg-white nav" scroll-with-animation :scroll-left="scrollLeft">
					<view class="cu-item" :class="index==TabCur?'text-green cur':''" v-for="(item,index) in scondnav" :key="index" @tap="tabSelect" :data-id="index" :data-index="scondnav[index].id">
						{{item.classname}}

					</view>
					

				</scroll-view> -->



			<view>
				<!-- 左边大图 -->
				<view class="bigimg" @click="tolookfor(recommend[0].tripcity)">
					<image :src="recommend[0].avatar[index]" mode=""></image>
				</view>

				<view class="">
					<p class="recommend">游记</p>
					<view class="userinfo">


						<p class="username" style="margin-top: 90%;margin-left: 30rpx;font-size: 35rpx;">
							我在&nbsp;{{recommend[0].tripcity}}</p>
					</view>
				</view>
			</view>
			<!-- 右边 -->
			<view class="rightimg">
				<image :src="item" v-for="(item,index) in recommend[0].avatar" mode="" :key="index"
					@click="changesize(index)">
				</image>
			</view>


		</view>




		<!-- 瀑布流 -->
		<!-- <Card></Card> -->
		<pubu ref='waterfall' :list='requiredData' :user='alluer'></pubu>

	</view>
</template>

<script>
	// 引入瀑布流
	// import card from '@/pages/Common-components/pubuliu.vue';
	import pubu from '@/components/TPlus-waterfall/TPlus-waterfall.vue';
	import request from '../../common/request.js';
	export default {

		components: {

			pubu

		},


		data() {
			return {
				navclass: [],
				list: [],
				requiredData: [],
				imgArr: [], // 存放模拟加载的数据,
				scondnav: [],
				Token: ' ',
				alluer: [],
				recommend: [],
				index: 0

			};

		},
		onLoad() {
			this.getsuershare();
			this.getData();
			this.getrecommend()
			this.getscondnav();

			setTimeout(() => {
				this.list = this.requiredData;

			}, 500)


		},
		onShow() {
			this.getsuershare()
		},


		methods: {
			changesize(index) {
				this.index = index
			},
			tolookfor(value) {
				uni.navigateTo({
					url: '/pages/lookforresult/lookforresult?value=' + value + '&&type=1'
				})
			},

			getrecommend() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/Articlerecommend',
					success: (res) => {
						console.log(res);
						this.recommend = res.data.data

					}
				})
			},


			firstDetaill(e) {
				console.log(e);
				var index = e.currentTarget.dataset.index
				var Name = e.currentTarget.dataset.name
				if (index != 9) {
					uni.navigateTo({
						url: '/pages/firstDetail/firstDetail?style=' + index + '&&Name=' + Name
					})
				} else {
					uni.navigateTo({
						url: '/pages/activity/activity'
					})
				}

			},
			getData() {
				// 定义请求参数

				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/classnamelist/get',
					success: (response) => {
						console.log("response", response);
						this.navclass = response.data.data
					},
					fail: (error) => {
						// 请求失败处理
						console.error('请求失败：', error);
					}
				})


			},


			tabSelect(e) {

				this.currentId = e.currentTarget.dataset.index
				console.log(this.currentId);
				console.log(e.currentTarget.dataset.id);
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60,
					this.getNewsData();
			},
			getscondnav() {
				uni.request({
					method: 'POST',
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/scondnav/get",
					success: (res) => {

						this.scondnav = res.data.data
					}
				})
			},
			lookfor() {
				uni.navigateTo({
					url: "/pages/lookfor/lookfor"
				})
			},
			getsuershare() {
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallArticle?status=1",
					success: (res) => {
						console.log(res);
						this.requiredData = res.data.articles
						this.alluer = res.data.user
					}
				})

			},
			itemTap(item) {
				// console.log(item);
			}
		}
	}
</script>

<style lang="scss">
	.box1 {
		height: 450rpx;
		background: #F5F5F5;

		.lookfor {

			position: absolute;
			top: 15rpx;

			background-color: #fff;
			border-radius: 50rpx;
			margin-left: 30rpx;
			height: 60rpx;
			width: 700rpx;

		}

		.lookfor input {
			position: absolute;
			top: 15rpx;




		}


		.row-item image {

			margin-top: 90rpx;
			display: flex;
			margin-left: 33rpx;
			width: 70rpx;
			height: 70rpx;
			flex-direction: column;
		}

	}

	.img image {
		margin-left: 640rpx;
		margin-top: 6rpx;
		width: 50rpx;
		height: 50rpx;

	}

	.row-item {

		flex: 1 1 20%;
		text-align: center;

		//每个元素宽度占比父类的三分之一
		height: 150rpx;
		line-height: 80rpx;


	}


	.row-parent {
		margin-left: 30rpx;
		// margin-top: 20rpx;
		position: absolute;
		top: 40rpx;
		width: 700upx;
		height: 150upx;
		display: flex;
		flex-direction: row; //设置布局方向为水平
		flex-wrap: wrap;

	}

	.box2 {

		.recommend {
			margin-top: 20rpx;
			margin-left: 20rpx;
			font-weight: 700rpx;
			font-size: 44rpx;
		}
	}

	.userinfo {
		position: absolute;
		top: 830rpx;
		display: flex;

		image {

			width: 80rpx;
			height: 80rpx;
			border-radius: 100rpx;
			margin-left: 15rpx;
		}

		.username {

			font-size: 26rpx;
			margin-top: 32rpx;
			margin-left: 10rpx;
			font-style: #fff;
			color: #fff;
		}
	}

	.bigimg image {
		margin-left: 10rpx;
		border-radius: 20rpx;
		width: 540rpx;
		height: 540rpx;
	}

	.title {
		font-size: 32rpx;

	}

	.rightimg {
		position: absolute;
		right: 20rpx;
		top: 533rpx;
		background: #F0EFEB;
	}

	.rightimg image {
		border-radius: 10rpx;
		margin-bottom: 5rpx;
		display: flex;
		width: 173rpx;
		height: 173rpx;
		flex-direction: column; //设置布局方向为水平

	}
</style>