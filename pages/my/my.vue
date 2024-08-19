<template>
	<view>

		<view class="dd" style="display: flex;">


			<image :src="UserInfo.avatarUrl" mode=""
				style="height: 170rpx; width: 170rpx;border-radius: 100rpx; margin-top: 180rpx;margin-left: 50rpx;">
			</image>

			<view class="name" style="margin-top: 220rpx;margin-left: 30rpx; font-size: 38rpx; font-weight: 600rpx;">
				{{ UserInfo.nickName}}
				<view class="zhanghao" style="margin-top: 20rpx;margin-left: 5rpx; font-size: 27rpx;color: darkgrey;">
					账号:1234567890
				</view>

				<!-- <image src="/static/images/聊天.png" mode="" style="height: 50rpx;width: 50rpx;position: absolute;top: 108rpx; right: 80rpx;"></image> -->
				<navigator url="/pages/shezhi/shezhi">
					<image src="../../static/images/icon-sett.png" mode=""
						style="height: 60rpx;width: 60rpx;position: absolute;top: 100rpx; right: 20rpx;"></image>
				</navigator>
			</view>





			<view class="inter" style="position: absolute;top: 440rpx; display: flex;">
				<view class="">
					<navigator :url="`/pages/lightcity/lightcity?openid=${openid}&&avatarUrl=${UserInfo.avatarUrl}`">
						<view class=""
							style="color: #000; font-weight: 700;margin-right: 20rpx; margin-left: 70rpx;margin-bottom: 15rpx;">
							{{mylightcity.length}}
						</view>
						<view class="" style="display: flex;">
							<text style="margin-left: 20rpx;">&nbsp; &nbsp;点亮城市</text>
							<image src="../../static/images/向右箭头.png" mode=""
								style="height: 20rpx;width: 20rpx; margin-left: 8rpx; margin-top: 11rpx;"></image>
						</view>
					</navigator>
				</view>

				<view class="">
					<navigator :url="`/pages/makeSign/makeSign?openid=${openid}&&avatarUrl=${UserInfo.avatarUrl}`">
						<view class=""
							style="color: #000; font-weight: 700;margin-right: 20rpx;margin-left: 100rpx;margin-bottom: 15rpx;text-align: center;">
							{{myMakeSignNum}}
						</view>
						<text style="margin-left: 90rpx;">&nbsp;打卡点</text>
						<image src="../../static/images/向右箭头.png" mode=""
							style="height: 20rpx;width: 20rpx; margin-left: 8rpx;"></image>
					</navigator>

				</view>
				<view class="">
					<navigator :url="`/pages/myActivity/myActivity?openid=${openid}`">
						<view class=""
							style="color: #000; font-weight: 700;margin-right: 30rpx; margin-left: 100rpx;margin-bottom: 15rpx;">
							{{myActivity.length}}
						</view>
						<text style="margin-left: 90rpx;">&nbsp;活动</text>
						<image src="../../static/images/向右箭头.png" mode=""
							style="height: 20rpx;width: 20rpx; margin-left: 8rpx;"></image>
					</navigator>
				</view>

				<view class="">
					<view class=""
						style="color: #000; font-weight: 700;margin-right: 20rpx; margin-left: 100rpx;margin-bottom: 15rpx;">
						11
					</view>
					<text style="margin-left: 70rpx;">&nbsp;历史浏览</text>
					<image src="../../static/images/向右箭头.png" mode=""
						style="height: 20rpx;width: 20rpx; margin-left: 8rpx;"></image>
				</view>



			</view>


		</view>
		<view class="tongaolan">

			<uni-notice-bar color="#2979FF" background-color="#EAF2FF" show-icon text="夏日出行,你准备好了吗" />
			</uni-section>
		</view>

		<!-- body -->
		<view class="mydingdan"
			style="background: #F5F5F5; width: 720rpx; border-radius: 25rpx; margin-top: 30rpx; height: 250rpx;">
			<view class="title" style="margin-left: 60rpx; font-size: 36rpx;font-weight: 800rpx;">
				我的社交
			</view>
			<view class="" style="display: flex; margin-left: 80rpx; margin-top: 30rpx;text-align: justify;">
				<view class="">
					<navigator :url="`/pages/myshoping/myshoping?openid=${openid}`">
						<image src="/static/images/评论.png" mode="" style="height: 80rpx; width: 80rpx;"></image>
						<view class="" style="text-align: center;">
							聊天
						</view>
					</navigator>
				</view>


				<view class="" style="margin-left: 99rpx;">
					<navigator url="">
						<image src="/static/images/新朋友.png" mode="" style="height: 70rpx; width: 70rpx;"></image>
						<view class="" style="margin-left: -15rpx;margin-top: 10rpx;text-align: center;">
							朋友
						</view>
					</navigator>
				</view>
				<view class="" style="display: flex;margin-top: ">
					<view class="" style="margin-left: 95rpx;">
						<navigator :url="`/pages/mylove11/mylove11?openid=${openid}`">
							<image src="../../static/images/我的收藏.png" mode=""
								style="height: 70rpx; width: 70rpx;text-align: center;"></image>
							<view class="" style="margin-left: -15rpx;margin-top: 10rpx;text-align: center;">
								我的收藏
							</view>
						</navigator>
					</view>
					<view class="" style="margin-left: 65rpx;">
						<navigator :url="`/pages/likeandcomment/likeandcomment?openid=${openid}`">
							<image src="../../static/images/赞或评论.png" mode=""
								style="height: 70rpx; width: 80rpx;text-align: center;"></image>
							<view class="" style="margin-left: -15rpx;margin-top: 10rpx;text-align: center;">
								赞或评论
							</view>
						</navigator>
					</view>

				</view>

			</view>

			<view class="box2"
				style="background: #F5F5F5; width: 720rpx; border-radius: 25rpx; margin-top: 30rpx; height: 450rpx;">

				<view class="" style="margin-left: 60rpx; font-size: 36rpx;font-weight: 700rpx;">
					我的旅行
					<image src="../../static/images/向右箭头.png" mode=""
						style="height: 20rpx;width: 20rpx; margin-left: 8rpx;"></image>
				</view>
				<navigator url="/pages/deliverGuide/deliverGuide">
					<button
						style="width: 360rpx;margin-top: 20rpx; border-radius: 50rpx; background: #B1B5D2; color: #fff; font-size: 26rpx;">+添加我的游记/vlog</button>
				</navigator>
				<view class="" style="color:grey; font-size: 24rpx; margin-left: 240rpx;margin-top: 10rpx;">
					用照片记录旅行的足迹
				</view>

				<view class="" style="display: flex; margin-top: 50rpx; margin-left: 45rpx;">

					<view class="" style="margin-left: 43rpx;">
						<navigator :url="`/pages/photo/photo?openid=${openid}`">
							<image src="../../static/images/照片.png" mode="" style="height: 70rpx; width: 70rpx;">
							</image>

							<view class="" style="text-align: center;">
								照片
							</view>
						</navigator>
					</view>
					<navigator
						:url="`/pages/userdetail/userdetail?avatarUrl=${UserInfo.avatarUrl}&&nickName=${UserInfo.nickName}&&openid=${openid}`">
						<view class="" style="margin-left: 99rpx;">
							<image src="../../static/images/视频.png" mode="" style="height: 70rpx; width: 70rpx;">
							</image>
							<view class="" style="text-align: center;">
								视频
							</view>
						</view>
					</navigator>
					<view class="" style="margin-left: 105rpx;">
						<navigator :url="`/pages/myartickes/myartickes?openid=${openid}`">
							<image src="../../static/images/新闻.png" mode="" style="height: 70rpx; width: 70rpx;">
							</image>
							<view class="" style="text-align: center;">
								游记
							</view>
						</navigator>
					</view>
					<view class="" style="margin-left: 105rpx;">
						<navigator :url="`/pages/chaogao/chaogao?openid=${openid}`">
							<image src="/static/images/写文章.png" mode="" style="height: 70rpx; width: 70rpx;"></image>
							<view class="" style="text-align: center;">
								草稿
							</view>
						</navigator>
					</view>

				</view>


			</view>
			<!-- 常用 -->
			<view class=" usualuse"
				style="background: #F5F5F5; width: 720rpx; border-radius: 25rpx; margin-top: 30rpx; height: 450rpx;">
				<view class="" style="margin-left: 60rpx; font-size: 36rpx;font-weight: 700rpx;">
					常用设置
				</view>
				<view class="" style="display: flex;margin-top: 20rpx;">
					<view class="" style="margin-left: 75rpx;">
						<navigator
							:url="`/pages/AIchat/AIchat?openid=${openid}&&avatarUrl=${UserInfo.avatarUrl}&&nickName=${UserInfo.nickName}`">
							<image src="../../static/images/机器人.png" mode=""
								style="height: 70rpx; width: 70rpx;text-align: center;"></image>
							<view class="">
								小图灵
							</view>
						</navigator>
					</view>
					<view class="" style="margin-left: 90rpx;">
						<image src="../../static/images/客服.png" mode=""
							style="height: 70rpx; width: 70rpx;text-align: center;"></image>
						<view class="">
							联系我们
						</view>
					</view>
				</view>
			</view>



		</view>


	</view>
</template>

<script>
	import {
		Static
	} from "vue"
	export default {
		data() {

			return {
				openid: [],
				mylightcity: [],
				UserInfo: [],
				myActivity: [],
				myMakeSignNum: '',
			}
		},
		onLoad() {

			this.getStorageopenid();
			// this.getinfodetail();
			this.getmylightcity();
			this.getmyactivity();
			this.myMakesign()


		},
		methods: {
			//下拉刷新
			onPullDownRefresh() {

				console.log('refresh');
				setTimeout(function() {
					uni.stopPullDownRefresh();
				}, 1000);
			},
			getinfodetail() {
				console.log('hhh');
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getSingleUser?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data);
						this.UserInfo = res.data.data[0]
					}
				})

			},
			getStorageopenid() {
				const value = uni.getStorageSync('openid');

				this.openid = value

				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getSingleUser?openid=' +
						value,
					success: (res) => {
						console.log(res.data);
						this.UserInfo = res.data.data[0]
					}
				})

			},
			//我的点亮城市总  数
			getmylightcity() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmylightcity?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.mylightcity = res.data.data;
					}
				})
			},
			//我的活动
			getmyactivity(value) {
				console.log(value);
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getMyactivity?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.myActivity = res.data.data;
					}

				})
			},
			// 我的打卡
			myMakesign() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/MyMakeSign?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data.data.length);
						this.myMakeSignNum = res.data.data.length
					}
				})
			}

		}
	}
</script>

<style lang="scss">
	.dd {

		border-radius: 25rpx;
		width: 100%;
		height: 530rpx;
		background-image: linear-gradient(-225deg, #E3FDF5 0%, #FFE6FA 100%);
	}
</style>