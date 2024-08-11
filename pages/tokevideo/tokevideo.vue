<template>
	<view>

		<camera v-if="!srcUrl && showCamera" device-position="back" flash="auto" binderror="onCameraError"
			style="width: 750rpx;height: 100vh;align-items: center;">
			<image src="/static/images/返回.png" @click="returnbar" mode=""
				style="width: 60rpx;height: 60rpx;margin-top: 60rpx;margin-left: 10rpx;"></image>
			<cover-view style="color: #fff;margin-top: 70rpx;margin-left: 360rpx;">
				{{totalSeconds}}
			</cover-view>
			<cover-view class="" style="position: absolute;bottom: 50rpx;display: flex;">
				<cover-image v-if="swich" @click="Choosevideo" src="/static/images/相册.png"
					style="width: 100rpx;height: 100rpx;margin-left: 100rpx;margin-top: 30rpx;"></cover-image>

				<cover-view>
					<cover-image v-if="swich" @click="startShoot" src="../../static/images/点击拍照.png"
						style="width: 150rpx;height: 150rpx;margin-left: 100rpx;"></cover-image>
					<cover-view v-if="swich" style="color: #fff;margin-left: 130rpx;font-size: 34rpx;">开始</cover-view>
				</cover-view>
				<cover-image v-if="swich" @click="startShoot" src="/static/images/打叉.png"
					style="width: 90rpx;height: 90rpx;margin-left: 100rpx;margin-top: 30rpx;"></cover-image>
				<cover-image v-if="!swich" @click="stopShoot" src="../../static/images/点击拍照.png"
					style="width: 150rpx;height: 150rpx;margin-left: 300rpx;"></cover-image>
				<cover-view v-if="!swich" style="color: #fff;margin-left: 345rpx;font-size: 34rpx;">结束</cover-view>
			</cover-view>

		</camera>



		<video v-if="srcUrl" id="myVideo" :src="srcUrl" controls
			style="width: 750rpx;height: 100vh;align-items: center;">
			<image src="/static/images/返回.png" @click="returntoke" mode=""
				style="width: 60rpx;height: 60rpx;margin-top: 50rpx;margin-left: 10rpx;"></image>
		</video>

		<view class="" style="margin-top: -190rpx; display: flex;" v-if="srcUrl">

			<cover-view class="" style="position: absolute;bottom: 40rpx;">
				<image @click="shareVlog" src="../../static/images/保存.png" mode=""
					style="width: 90rpx;height: 90rpx;;margin-left: 330rpx"></image>
			</cover-view>


		</view>
		<view class="cu-load load-modal" v-if="loadModal">

			<view class="gray-text">发表中.....</view>
		</view>
	</view>




</template>

<script>
	export default {
		data() {
			return {
				cameraContext: null,
				showCamera: true,
				loadModal: false,
				srcUrl: null,
				timer: 0,
				totalSeconds: 0,
				swich: true,
				statusBarHeight: 0,
				PageWidtht: 0,
				PageHidtht: 0,


			};

		},
		onReady() {
			this.cameraContext = uni.createCameraContext()
		},
		onLoad() {
			var that = this
			uni.getSystemInfo({
				success: function(e) {
					console.log(e);
					that.PageHidtht = e.screenHeight
					that.PageWidtht = e.screenWidth
					that.statusBarHeight = e.statusBarHeight

				}
			})
		},

		methods: {
			// 开始拍摄
			startShoot() {

				this.swich = false
				this.totalSeconds = 0
				this.showCamera = true
				this.cameraContext.startRecord({
					timeoutCallback: () => {
						console.log(this.totalSeconds, '超出限制时长');
					},
					timeout: 300,
					success: (res) => {
						this.timer = setInterval(() => {
							this.totalSeconds++
						}, 1000)
						console.log(res, '开始拍摄');
					},
					fail: (err) => {
						this.showCamera = false
						uni.showToast({
							title: '录制视频失败',
							icon: 'none',
							mask: true
						})
					}
				})
			},

			// 结束拍摄
			stopShoot() {

				this.swich = true;
				if (this.timer) clearInterval(this.timer)
				this.cameraContext.stopRecord({
					compressed: true,
					success: (res) => {
						this.srcUrl = res.tempVideoPath
						// TODO 获取数据帧
						console.log(res, '结束拍摄');
					},
					fail: (err) => {
						uni.showToast({
							title: '录制视频失败',
							icon: 'none',
							mask: true
						})
						console.log(err, '录制视频失败');
					},
					complete: () => {
						this.showCamera = false
					}
				})
			},
			returntoke() {
				this.srcUrl = null
				this.showCamera = true
			},
			Choosevideo() {

				uni.chooseVideo({
					sourceType: ['camera', 'album'],

					success: (res) => {
						console.log(res);
						this.srcUrl = res.tempFilePath
					}
				});
			},
			uploadmsg() {
				this.loadModal = true
				let promises = this.srcUrl
				return new Promise((resolve, reject) => {
					// 
					uniCloud.uploadFile({
						filePath: this.srcUrl,
						cloudPath: `${Date.now()}.mp4`,
						success: (res) => {
							// 更新this.imgList的引用
							this.srcUrl = res.fileID


							this.loadModal = false
							console.log("Image uploaded:", res.fileID);
							console.log(this.srcUrl);
							resolve(res); // 解决Promise
						},
						fail: (err) => {
							console.error("Failed to upload image:", err);
							reject(err); // 拒绝Promise
						}
					});

				});

				// 返回一个处理所有Promise的Promise
				return Promise.all(promises);
			},

			async shareVlog() {
				await this.uploadmsg()
				uni.navigateTo({
					url: '/pages/ShareVlog/ShareVlog?url=' + this.srcUrl
				})
			},
			returnbar() {
				uni.switchTab({
					url: "/pages/wheretogo/wheretogo"
				})
			}
		}
	}
</script>

<style lang="scss">

</style>