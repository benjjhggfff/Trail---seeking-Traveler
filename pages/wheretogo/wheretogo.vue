<template>
	<view>
		<view class="" style="background-color: #fff; height: 100rpx;">
			<!-- 搜索 -->
			<view class="lookfor">

				<view class="img">
					<image src="../../static/images/搜索.png" mode=""></image>
					<input type="text" placeholder="搜索" @input="autoSearch" v-model="value">
				</view>

			</view>


			<navigator url="/pages/userdetail/userdetail">
				<view class="userphoto">
					<image :src="UserInfo.avatarUrl" mode=""></image>

				</view>
			</navigator>
			<view class="loadup">
				<navigator url="/pages/tokevideo/tokevideo">
					<image src="../../static/images/发布.png" mode=""></image>
				</navigator>
			</view>
			<navigator url="/pages/ShareVlog/ShareVlog">
				<view class="msg">

					<image src="/static/images/加.png" mode=""></image>
				</view>
			</navigator>
		</view>
		<view v-if="!value">
			<scroll-view scroll-x class="bg-white nav" scroll-with-animation :scroll-left="scrollLeft"
				style="margin-top: rpx;background-color: #fff; ">
				<view class="cu-item" :class="index==TabCur?'text-green cur':''" v-for="(item,index) in scondnav"
					:key="index" @tap="tabSelect" :data-id="index">
					{{item.classname}}
				</view>
			</scroll-view>

			<!-- 视频瀑布流 -->

			<!-- 	<view >
			<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000"  class="swiper">
				<swiper-item v-for="(item,index) in swiper" :key="index">
					<view class="swiper-item" >
						<image :src="item.swiperimg" mode=""></image>
					</view>
				</swiper-item>
			
			</swiper>
		</view> -->
			<swiper :class="dotStyle?'square-dot':'round-dot'" :indicator-dots="true" :circular="true" :autoplay="true"
				interval="5000" duration="500" @change="cardSwiper" indicator-color="#8799a3"
				indicator-active-color="#0081ff" style="margin-left: 10rpx;height: 350rpx;">
				<swiper-item v-for="(item,index) in visibleItems" :key="index" :class="cardCur==index?'cur':''"
					v-if="TabCur===item.type">
					<navigator :url="'/pages/videofull/videofull?id='+item._id">
						<view class="swiper-item">
							<image :src="item.imgList[0]" mode="aspectFill"
								style="border-radius: 15rpx;margin-top: 10rpx;">
							</image>
							<video :src="item.url" autoplay loop muted :show-play-btn="false" :controls="false"
								objectFit="cover" v-if="item.type=='video'"></video>
						</view>
					</navigator>
				</swiper-item>
			</swiper>


			<view class="" style="font-size: 40rpx;font-weight: 600rpx; margin-left: 40rpx; margin-top: 20rpx;">
				热门推荐
			</view>
			<view class=" video" v-if="TabCur===0">



				<view class="video-item" v-for="(item,index) in videolist" :key="index"
					style="margin-top: 10rpx; height: 450rpx; width: 345rpx;margin-left: 23rpx;">
					<view class="">
						<navigator :url="'/pages/videofull/videofull?id='+item._id">
							<!-- <video :src="item.url" :controls=contrl  title="飞行小猪" @click="gotoful" :show-center-play-btn=show object-fit='fil'> -->
							<image :src="item.imgList[0]" mode=""
								style="height: 370rpx;width: 310rpx; border-radius: 20rpx; margin-left: 10rpx; margin-top: 15rpx;">
							</image>


							<view class="title"
								style="text-align: center;overflow: hidden;text-overflow: ellipsis;width: 345rpx;">
								{{item.title}}
							</view>
						</navigator>
					</view>

				</view>

			</view>
			<view class=" video" v-if="TabCur!=0">



				<view class="video-item" v-for="(item,index) in typevlog" :key="index"
					style="margin-top: 10rpx; height: 450rpx; width: 345rpx;margin-left: 23rpx;">
					<view class="">
						<navigator :url="'/pages/videofull/videofull?id='+item._id">
							<!-- <video :src="item.url" :controls=contrl  title="飞行小猪" @click="gotoful" :show-center-play-btn=show object-fit='fil'> -->
							<image :src="item.imgList[0]" mode=""
								style="height: 370rpx;width: 310rpx; border-radius: 20rpx; margin-left: 10rpx; margin-top: 15rpx;">
							</image>


							<view class="title"
								style="text-align: center;overflow: hidden;text-overflow: ellipsis;width: 345rpx;">
								{{item.title}}
							</view>
						</navigator>
					</view>

				</view>

			</view>
		</view>
		<view class="guessyourloke" v-for="(item,index) in allArea" :key="index"
			style="position: absolute;left: 18%; background-color: #fff;width: 55%; border-radius: 4rpx;border: 1rpx solid darkgrey;margin-top: -10rpx;font-size: 30rpx;">
			<navigator :url="`/pages/videofull/videofull?id=${item._id}`">
				<view class="title" v-html="item.addressHtml" style="margin-left: 50rpx;">

					<view class="cu-item" :class="menuArrow?'arrow':''">

						<text class="cuIcon-discoverfill text-orange"></text>

					</view>



				</view>
			</navigator>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {
				cardCur: 0,

				dotStyle: false,
				value: '',
				allArea: [],
				towerStart: 0,
				direction: '',
				UserInfo: [],
				//////


				TabCur: 0,
				show: false,
				scrollLeft: 0,
				scondnav: [], //导航
				videolist: [], //视频
				swiper: [],
				contrl: false,
				gridConfig: {
					columnNum: 2, //列数
					border: true, //是否显示边框
					square: false, // 是否正方形布局
					clickable: true, // 是否可点击
				},
				scorllTop: 0, //当前滚动距离
				typevlog: []

			};
		},
		onLoad() {
			this.getscondnav(),
				this.getswiper(),
				this.getvlog()
			this.getStorage()
		},
		computed: {
			visibleItems() {
				// 返回 videolist 的前 4 个元素
				return this.videolist.slice(0, 4);
			}
		},
		mounted() {
			uni.getSystemInfo({
				success: res => {
					console.log('获取手机宽高', res);
					this.imgWidth = res.windowWidth * 0.48; // 定义所有图片的宽 ( 屏幕宽  *  0.48 ）
				}
			});
		},
		methods: {
			getStorage() {
				const value = uni.getStorageSync('UserInfo');
				// console.log(value);
				this.UserInfo = value
			},
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				console.log(e.currentTarget.dataset.id);
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getTypeVlog?type=' + e
						.currentTarget.dataset.id,
					success: (res) => {
						console.log(res);
						this.typevlog = res.data.data
					}
				})
			},
			cardSwiper(e) {
				this.cardCur = e.detail.current
			},
			gotoful() {
				uni.navigateTo({
					url: "/pages/videofull/videofull"
				})
			},
			// 导航
			getscondnav() {
				uni.request({
					method: 'POST',
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/scondnav/get",
					success: (res) => {
						if (res && res.data && Array.isArray(res.data.data)) {
							this.scondnav = res.data.data
						} else {
							console.error('API 返回的数据格式不正确');
						}
					}


				})

			},
			getswiper() {
				uni.request({
					method: 'POST',
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/swiper/get",
					success: (res) => {
						if (res && res.data && Array.isArray(res.data.data)) {
							this.swiper = res.data.data
						} else {
							console.error('API 返回的数据格式不正确');
						}
						// console.log(res);

					}
				})
			},
			getvlog() {
				let that = this;
				let status = 1;
				uni.request({
					method: 'POST',
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/vlog/get",
					success: (res) => {
						console.log(res);
						that.videolist = res.data
					},
					fail: (err) => {
						console.error("请求失败:", err);
					}
				});
			},
			onVideoPlay() {
				uni.createVideoContext(`video-${index}`).play() //播放选中视频
			},
			onListScroll(e) {

				this.scorllTop = e.detail.scorllTop //获得滚动距离

			},
			//模糊搜索
			autoSearch() {
				if (this.value) {
					this.hotcity = []
				} else {
					this.hotcity = this.Gethotcity
				}

				// 清空搜索结果数组
				this.allArea = [];

				// 关键词过滤
				const searchKeyword = this.value.toLowerCase().trim();
				if (searchKeyword !== '') {
					// 使用数组的 filter 方法，将过滤后的结果重新赋值给 this.allArea
					this.allArea = this.videolist.filter(item =>

						item.title.toLowerCase().includes(searchKeyword)
					);
				}

				this.$forceUpdate();
				this.changeColor(this.allArea)
			},
			changeColor(result) {
				if (this.value) {
					let replaceReg = new RegExp(this.value, "ig");
					result.forEach((item, index) => {
						result[index].addressHtml = item.title.replace(replaceReg,
							`<span style="color: #4d91cc">$&</span>`);
						// 如果需要，也可以对用户名进行相同的处理
						// result[index].usernameHtml = item.username.replace(replaceReg, `<span style="color: #FDAD4E">$&</span>`);
					});
				}
				return result;
			},
		}
	}
</script>

<style lang="scss">
	// 搜索
	.lookfor input {
		position: absolute;
		top: 8rpx;
		left: 30rpx;
		width: 360rpx
	}

	.bg-white {
		background: #fff;
	}

	.img image {
		margin-left: 340rpx;
		margin-top: 0rpx;
		width: 60rpx;
		height: 60rpx;

	}

	.lookfor {

		position: absolute;
		top: 10rpx;

		background-color: #fff;
		border-radius: 50rpx;
		border: darkgrey solid 1rpx;
		margin-left: 140rpx;
		height: 60rpx;
		width: 400rpx;
		margin-bottom: 140rpx;
	}


	.cu-item {
		color: #000;
		font-size: 30rpx;
	}

	.text-green {
		color: lightsteelblue;
		/* 绿色字体颜色 */
		font-size: 34rpx;
	}

	.video {
		display: flex;
		flex-wrap: wrap;

		text-align: center;
		height: 470rpx;
		margin-bottom: 0rpx;
		background: #F5F5F5;
	}

	.video-item {

		// flex: 0 0 calc(50% - 10rpx);/* 将视频容器设置为一行的一半宽度，并留出一些间距 */
		height: 370rpx;
		margin-bottom: 10rpx;
		margin-left: 17rpx;
		// margin-right: 12rpx;
		background: #fff;
		border-radius: 15rpx;

	}

	.video video {
		width: 350rpx;
		height: 191rpx;
		margin-top: 15rpx;

		border-radius: 17rpx;

	}

	.title {
		text-align: left;
	}

	.swiper {
		height: 400rpx;
	}

	.swiper-item {
		width: 730rpx;
		height: 400rpx;
	}

	.swiper image {
		width: 730rpx;
		height: 400rpx;
		margin-left: 10rpx;
		border-radius: 20rpx;
		margin-top: 10rpx;
	}

	// 用户头像
	.userphotov {}

	.userphoto image {
		height: 70rpx;
		width: 70rpx;
		border-radius: 100rpx;
		margin-left: 20rpx;
	}

	// 消息
	.msg image {
		position: absolute;
		top: 8rpx;
		right: 20rpx;
		height: 60rpx;
		width: 60rpx;
		border-radius: 100rpx;
		margin-left: 20rpx;
	}

	// 发布
	.loadup image {
		position: absolute;
		top: 8rpx;
		right: 110rpx;
		height: 55rpx;
		width: 55rpx;

		margin-left: 20rpx;
	}

	page {}
</style>