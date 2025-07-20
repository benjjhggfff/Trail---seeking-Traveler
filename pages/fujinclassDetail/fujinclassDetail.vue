<template>
	<view>


		<view class="" v-for="(item,index) in content" :key="index">
			<view class="" v-if="id==item.id">
				<swiper class="screen-swiper" :class="dotStyle?'square-dot':'round-dot'" :indicator-dots="true"
					:circular="true" :autoplay="true" interval="5000" duration="500"
					style="width: 760rpx; height: 900rpx; margin-left: 0rpx; ">
					<swiper-item v-for="(itemimg,index1) in item.photos" :key="index1">
						<image :src="itemimg.url" style="width:750rpx ;height: 900rpx;"></image>

					</swiper-item>
				</swiper>

				<!-- 内容区 -->
				<view class="" style="margin-left: 0rpx;background-color: #fff;border-radius: 15rpx;">
					<view class="title"
						style="font-size: 40rpx;font-weight: 700rpx; color: black;margin-top: 10rpx;margin-left: 20rpx;">
						{{item.name}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
						{{item.type}}
					</view>

					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx" v-if="item.timestamp">
						营业时间：{{item.timestamp}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
						评分：{{item.biz_ext.rating}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx" v-if="item.tel">
						电话：{{item.tel}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
						详细地址：{{item.cityname}}&nbsp;{{item.adname}}&nbsp;{{item.address}}
					</view>

				</view>


				<view class="" style="background-color: #fff;height: 300rpx;">
					<view class="" style="display: flex;">
						<image :src="UserInfo.avatarUrl" mode=""
							style="width: 100rpx;height: 100rpx;border-radius: 100rpx;margin-left: 20rpx;"></image>
						<view class="" style="font-size: 32rpx;margin-top: 30rpx;margin-left: 30rpx;">
							离我的距离
						</view>
						<view class="" style="font-size: 32rpx;margin-top: 30rpx;margin-left: 30rpx;" v-if="distance">
							{{distance}} 公里
						</view>
						<view class="" v-if="!distance">
							<button @click="getDistance" :data-location="item.location"
								style=" width: 110rpx;margin-left: 270rpx;height: 60rpx;text-align: center;margin-top: 20rpx;background-color: lightsteelblue; font-size: 28rpx;color: #fff;">获取</button>
						</view>
					</view>
				</view>

				<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]">


					<button class="" @click="gotothere(item.location)" style="background-color:#fff;width: 362rpx;">去这里
					</button>

				</view>



			</view>

		</view>




	</view>


</template>

<script>
	import getdateTime from '../../common/getdateTime.js'
	export default {
		data() {
			return {
				cardCur: 0,
				content: '',
				view: [],
				id: '',
				longitude: '',
				latitude: '',
				UserInfo: [],
				distance: '',
				openid: '',
				nowTime: '',
				viewlocation: '',
				distance2: '',
				collectionNUM: '',
				makeSignnNUM: ''
			};
		},
		onLoad(e) {
			this.id = e.id,
				this.longitude = e.longitude,
				this.latitude = e.latitude,
				this.viewlocation = e.location
			this.getStoragefujin()

			this.getStorage()
			this.getStorageopenid()


		},
		methods: {

			getStoragefujin() {
				const value = uni.getStorageSync('content');

				if (value) {
					this.content = value


				}


			},
			getStorage() {
				const value = uni.getStorageSync('UserInfo');
				console.log(value);
				this.UserInfo = value
			},
			getStorageopenid() {
				const value = uni.getStorageSync('openid');
				// console.log(value);
				this.openid = value
			},
			//计算离我的距离

			getDistance(e) {

				var location = e.currentTarget.dataset.location;
				console.log(location);
				// 假设 location 是一个包含 longitude 和 latitude 属性的对象
				var coords = location.split(',');
				var longitude = coords[0]; // 经度
				var latitude = coords[1]; // 纬度
				// 构建请求的 URL，使用传入的 location 坐标作为终点坐标
				var url = 'https://api.pearktrue.cn/api/map/distance.php?' +
					'start_lon=' + this.longitude + // 起点经度，这里保持不变
					'&start_lat=' + this.latitude + // 起点纬度，这里保持不变
					'&end_lon=' + longitude + // 终点经度，使用传入的 location 坐标
					'&end_lat=' + latitude; // 终点纬度，使用传入的 location 坐标

				// 使用 uni.request 发送请求
				uni.request({
					url: url,
					success: (res) => {
						console.log(res);
						var coords1 = res.data.data.distance.split('.')
						this.distance = coords1[0]
						console.log(this.distance);
					}
				});
			},

			gotothere(location) {
				var pages = getCurrentPages(); // 当前页

				var prevPage = pages[pages.length - 3]; //上个页面
				uni.navigateBack({
					delta: 2,
					success() {
						// 使用 $vm 监听调用 上一页面的 list() 方法
						prevPage.$vm.openChooseLocation2(location);
					}
				})
			}


		}
	}
</script>

<style lang="scss">
	.fixed-nav {
		position: fixed;
		top: 0rpx;
		left: 0;
		width: 100%;
		height: 80px;
		background-color: #ffffff;
		border-bottom: 1px solid #eaeaea;
		display: flex;
		align-items: center;
		padding: 0 20px;
		/* 左右内边距，根据实际情况调整 */
		z-index: 1000;
		/* 确保导航栏在页面元素之上 */
	}

	.content {
		margin-top: 60px;
		/* 设置内容距离顶部的距离，确保内容不被导航栏遮挡 */
	}

	.avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		margin-right: 10px;
	}

	.username {
		font-size: 16px;
		font-weight: bold;
	}

	.comment {
		height: 100rpx;
		position: fixed;
		top: 0rpx;
		left: 0;
		z-index: 0;
		/* 确保导航栏在页面元素之上 */
	}
</style>