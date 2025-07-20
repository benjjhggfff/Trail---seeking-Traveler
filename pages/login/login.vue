<template>
	<view>
		<!--pages/about/about.wxml-->
		<!-- 获取用户头像或昵称 -->
		<view class="v1" style="margin-top: 100rpx;">
			<view class="v2" style="margin-top: 40rpx;">
				<button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="onChooseAvatar"
					style="width: 120rpx;" v-if="avatarUrl">
					<view class="avatar" style="width: 120rpx; height: 120rpx; margin-left: -30rpx;">
						<image class="avatar-img" :src="avatarUrl" style="width: 100%; height: 100%;"></image>
					</view>
				</button>


				<!-- 手机号 -->

				<!-- 密码 -->
				<view class="" style="margin-left: 150rpx; margin-top: 70rpx;display: flex;" v-if="avatarUrl">
					<view class="" style="width: 100rpx;margin-top:32rpx ; margin-left: 11rpx;font-size: 35rpx;">
						昵称
					</view>
					<view class="" style="font-size: 35rpx;">
						<input type="nickname" placeholder="获取昵称" @focus="onNicknameInput" :value="nickName" />
					</view>



				</view>

				<view class="denglu">
					<button open-type="getUserInfo" @getuserinfo="getUserInfo">登录</button>

				</view>




			</view>
		</view>


	</view>


	</view>
</template>

<script>
	export default {
		data() {
			return {
				windowWidth: "",
				windowHeight: "",
				TabCur: 0,
				scrollLeft: 0,
				avatarUrl: "",
				nickName: '',
				UserInfo: [],
			};
		},
		mounted() {
			uni.getSystemInfo({
				success: res => {
					console.log('获取手机宽高', res);
					this.windowHeight = res.windowHeight
					this.windowWidth = res.windowWidth

				}
			});
		},
		onLoad() {

			this.getStorage()
		},


		methods: {
			//如果不是第一次登录
			getStorage() {
				const value = uni.getStorageSync('UserInfo');
				console.log(value.nickName);
				if (value) {
					this.avatarUrl = value.avatarUrl
					this.nickName = value.nickName
					uni.setStorage({
						key: 'UserInfo',
						data: value
					})
				}


			},

			// 获取头像
			onChooseAvatar(e) {
				console.log('微信头像信息', e)
				// 将数据赋值
				const {
					avatarUrl
				} = e.detail
				this.avatarUrl = avatarUrl
			},
			// 
			onNicknameInput(e) {
				console.log(e);
				this.nickName = e.detail.value
			},
			getUserInfo() {
				if (this.avatarUrl) {

					this.getLogin(this.UserInfo)
				} else {
					uni.showModal({
						title: "使用微信一键登录",
						showCancel: true,
						cancelColor: "#000000",
						confirmColor: "#42b983",
						success: (success) => {
							if (success.confirm) {
								uni.showLoading({
									title: '登录中...'
								})
								uni.getUserProfile({
									desc: '获取用户信息，进行登录',
									success: (res) => {
										//调用登录函数
										this.UserInfo = res.userInfo
										if (this.UserInfo.nickName == "微信用户") {
											if (this.nickName && this.avatarUrl) {
												this.UserInfo.nickName = this.nickName,
													this.UserInfo.avatarUrl = this.avatarUrl
											} else {
												uni.showToast({
													title: '头像昵称不能为空',
													icon: 'none',
													duration: 2000
												})
											}

										}
										if (this.UserInfo.nickName != "微信用户") {
											this.getLogin(this.UserInfo)
											//存储用户信息
											uni.setStorage({
												key: 'UserInfo',
												data: this.UserInfo
											})
										}

									}
								})
							}
							if (success.cancel) {
								uni.showToast({
									title: '用户取消登录!',
									icon: 'none',
									duration: 2000
								});
							}


						}
					})
				}


			},
			// 微信登录
			getLogin(userInfo) {
				uni.showLoading({
					title: '登录中...'
				})
				uni.login({
					provider: 'weixin',
					success: (res) => {
						// 调用云函数
						uniCloud.callFunction({
							name: 'login', // 云函数名称
							data: { // 需要传递给云函数的参数
								userinfo: userInfo,
								code: res.code
							}
						}).then(ress => {
							console.log("ress", ress);
							console.log();
							//判断是否返回了用户数据
							if (ress.result.affectedDocs != 0) {
								console.log(ress.result.data);

								// 存储token
								uni.setStorage({
									key: 'Token',
									data: ress.result.data[0].token
								})
								uni.setStorage({
									key: 'openid',
									data: ress.result.data[0].openid
								})
								// token
								// 设置默认的过期时长，例如24小时
								const defaultExpiresIn = 3 * 3600 * 1000;
								uni.setStorageSync("expiresIn", new Date().getTime() +
									defaultExpiresIn);

								uni.showToast({
									title: '登录成功',
									icon: 'none',
									duration: 2000
								});
								setTimeout(() => {
									// 跳转首页
									uni.switchTab({
										url: '/pages/first/first'
									})
								}, 2000)
							} else {
								uni.showToast({
									title: '登录失败',
									icon: 'none',
									duration: 2000
								});
							}
							uni.hideLoading()


						}).catch(err => {
							console.log(err);
							uni.showToast({
								title: '登录失败',
								icon: 'none',
								duration: 2000
							});
						})
					}
				})
			},




		}
	}
</script>

<style lang="scss">
	page {

		background-image: url(' https://mp-edaf35b6-c97c-4883-aade-1991c67b6058.cdn.bspapp.com/cloudstorage/95f8fc1c-0434-4f39-9e91-d901a20c41bd.jpg');
		background-size: cover;
		background-repeat: no-repeat;



	}

	.v1 {

		width: 550rpx;
		padding-top: 45%;

		margin-left: 95rpx;
		border: #fff;
		border-radius: 40rpx;
		height: 900rpx;
	}

	.v1 .dltext {
		font-size: 60rpx;
		padding-left: 50rpx;
	}

	/* .iconfont {
font-size: larger; */
	.iconfont {
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		text-align: center;
		line-height: 100rpx;
		/* background: rgb(200, 212, 236); */
		font-size: 60rpx;
		/* color: aliceblue; */
		/* margin: 20rpx 0; */
	}

	.phonumber {
		display: flex;
		margin-top: 50rpx;
		margin-bottom: 70rpx;
		margin-left: 30rpx;
		border-bottom: 3rpx solid rgb(58, 57, 57)
	}

	.password {
		margin-top: 50rpx;
		margin-bottom: 70rpx;
		margin-left: 30rpx;
		display: flex;

		border-bottom: 3rpx solid rgb(58, 57, 57)
	}

	.v2 .zhuce {
		display: flex;
		font-size: 25rpx;
		margin-top: 15rpx;
		margin-left: 85rpx;
		width: 370rpx;
		/* position: absolute; */
		justify-content: space-between;


	}

	.v2 input {
		margin-top: 35rpx;
	}

	.denglu button {
		margin-top: 100rpx;
		border-radius: 60rpx;
		height: 80rpx;
		width: 300rpx;
		background: linear-gradient(to right, #f3f0f2, rgb(198, 225, 240));
		color: #91868d;
		padding-top: 0rpx;
		/* padding-bottom: 30rpx; */

	}

	.wechatdenlu .iconfont {
		display: flex;
		margin-left: 220rpx;
		font-size: 60rpx;
		height: 100rpx;

	}

	.v1 .v2 .xieyi {
		margin-left: 30rpx;
		/* margin-top: 680rpx; */
		width: 400rpx;
		display: flex;
		position: absolute;
		font-size: 20rpx;
		padding-top: 40rpx;
	}

	.wechatdenlu .enz {
		/* text-align: center; */
		padding-left: 166rpx;
		margin-top: 30rpx;
		font-size: 25rpx;
		border-top: 3rpx solid rgb(58, 57, 57)
	}

	.line {
		margin-left: 5rpx;
		margin-top: 90rpx;
		width: 120rpx;
		height: 3rpx;
		/* background-color:#FFFFFF; */
	}

	.xieyi .isXY {

		transform: scale(.6)
	}
</style>