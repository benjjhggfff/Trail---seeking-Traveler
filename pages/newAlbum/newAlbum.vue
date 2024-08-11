<template>
	<view class="home" style="background-color: #FFF;">


		<view class="" v-if="readOnly" style=" width: 740rpx">
			<textarea name="" id="" cols="30" @input="getinput" rows="10" v-if="value===0"
				style="margin-left: 35rpx; margin-top: 30rpx; width: 740px;" placeholder="说点什么吧"
				@blur="getinput"></textarea>
			<view class="" style="width:740rpx;">
				<view style=" margin-left: -40rpx;position: absolute;  left: 44px;width:740rpx; ">
					<view class="grid col-4 grid-square" style="width: 700rpx; height: auto;;">
						<view class="bg-img" v-for="(item,index) in imgList" :key="index" @tap="ViewImage"
							:data-url="imgList[index]" style="height: 230rpx; width: 223rpx; margin-left: -12rpx;">
							<image :src="imgList[index]" mode="aspectFill"></image>
							<view class="cu-tag bg-red" @tap.stop="DelImg" :data-index="index">
								<text class='cuIcon-close'></text>
							</view>
						</view>

						<view class="solids" @tap="ChooseImage" v-if="imgList.length<9" style="margin-left: 10rpx;">
							<text class='cuIcon-cameraadd'></text>
						</view>
					</view>


					<view class="" style="display: flex;margin-top: 20rpx;">
						<view class=""
							style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

						</view>
						<view class="" style=" margin-left: 10rpx;display: flex;" v-if="value===0">
							<view class="">
								请上传照片
							</view>

						</view>
						<view class="" style=" margin-left: 10rpx;display: flex;">
							<view class="">
								选择照片
							</view>

						</view>
					</view>
					<view style=" margin-left: -40rpx;position: absolute;  left: 44px;width:740rpx; " v-if="value===0">
						<view class=" grid col-4 grid-square" style="width: 700rpx; height: auto;;">
							<view class="bg-img" v-for="(item,index) in imgList2" :key="index" @tap="ViewImage2"
								:data-url="imgList2[index]"
								style="height: 230rpx; width: 226rpx; margin-left: -15rpx;margin-top: 15rpx;">
								<image :src="imgList2[index]" mode="aspectFill"></image>
								<view class="cu-tag bg-red" @tap.stop="DelImg2" :data-index="index">
									<text class='cuIcon-close'></text>
								</view>
							</view>

							<view class="solids" @tap="ChooseImage2" style="margin-left: -10rpx;margin-top: 50rpx;"
								v-if="!imgList2[0]">
								<text class='cuIcon-cameraadd' style="margin-top: 10rpx;"></text>
							</view>
						</view>

					</view>

					<view class="">
						<view class="" style="display: flex;margin-top: 270rpx;" v-if="value===0">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

							</view>
							<view class="" style=" margin-left: 10rpx;display: flex;">
								<view class="">
									请上传封面
								</view>

							</view>
						</view>
						<view class="" style="display: flex;margin-top: 60rpx;" v-if="value===0">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

							</view>
							<view class="" style=" margin-left: 10rpx;display: flex;">
								<view class="">
									相册名称
								</view>
								<input type="text" placeholder="请输入相册名称" @input="getitle"
									style="margin-left: 30rpx;margin-top: -5rpx;" />
							</view>
						</view>


						<view class="" style="display: flex;">

							<button @click="create" v-if="value===0"
								style="width: 220rpx; background-color: lightsteelblue; border-radius: 30rpx;margin-top: 20rpx; margin-left: 30%; color: #FFF; font-weight: 200;">新&nbsp;建</button>
							<button @click="Continue" v-if="value!=0"
								style="width: 220rpx; background-color: lightsteelblue; border-radius: 30rpx;margin-top: 20rpx; margin-left: 30%; color: #FFF; font-weight: 200;">上&nbsp;传</button>
							<view class="cu-load load-modal" v-if="loadModal">

								<view class="gray-text">上传中.....</view>
							</view>
						</view>

					</view>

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
				toolbarConfig: {

					iconSize: '20px',
					iconColumns: 10
				},
				readOnly: true,
				id: '',
				value: 0,
				nowTime: '',
				loadModal: false,
				openid: '',
				content: '',
				vlogURl: '',
				title: '',
				imgList: [],
				imgList2: [],
				mediaQueryOb: null, // 响应式媒体查询
			}
		},
		mounted() {
			this.testMediaQueryObserver()
		},
		destroyed() {
			this.mediaQueryOb.disconnect() //组件销毁时停止媒体查询监听
			this.mediaQueryOb = null
			console.log('==== destroyed :')
		},
		onLoad(e) {
			if (e.value) {
				this.value = e.value
			}
			this.value = e.value
			this.id = e.id

			this.getStorage()
		},
		methods: {
			//获取用户信息
			getStorage() {
				const value = uni.getStorageSync('openid');
				console.log(value);
				this.openid = value
			},
			getinput(event) {
				console.log(event.detail);
				this.content = event.detail.value
			},

			getitle(e) {
				this.title = e.detail.value
			},
			LoadModal() {
				this.loadModal = true; // 显示加载模态框
				setTimeout(() => {
					this.loadModal = false; // 关闭加载模态框

					if (!this.loadModal) {
						uni.navigateTo({
							url: '/pages/photo/photo?openid=' + this.openid
						});
					}
				}, 2000); // 设置延迟时间为2000毫秒（2秒）
			},
			ChooseImage() {
				uni.chooseImage({
					count: 9, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album','camera'], //从相册选择
					success: (res) => {
						if (this.imgList.length != 0) {
							this.imgList = this.imgList.concat(res.tempFilePaths)
						} else {
							this.imgList = res.tempFilePaths
						}
					}
				});
			},
			ChooseImage2() {
				uni.chooseImage({
					count: 9, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album','camera'], //从相册选择
					success: (res) => {
						if (this.imgList2.length != 0) {
							this.imgList2 = this.imgList2.concat(res.tempFilePaths)
						} else {
							this.imgList2 = res.tempFilePaths
						}
					}
				});
			},
			uploadmsg() {

				let promises = this.imgList.map((filePath, index) => {
					return new Promise((resolve, reject) => {
						// 
						uniCloud.uploadFile({
							filePath,
							cloudPath: `${Date.now()}.jpg`,
							success: (res) => {
								// 更新this.imgList的引用
								this.imgList[index] = res.fileID



								console.log("Image uploaded:", res.fileID);
								resolve(res); // 解决Promise
							},
							fail: (err) => {
								console.error("Failed to upload image:", err);
								reject(err); // 拒绝Promise
							}
						});
					});
				});

				// 返回一个处理所有Promise的Promise
				return Promise.all(promises);
			},
			uploadmsg2() {

				let promises = this.imgList2.map((filePath, index) => {
					return new Promise((resolve, reject) => {
						// 
						uniCloud.uploadFile({
							filePath,
							cloudPath: `${Date.now()}.jpg`,
							success: (res) => {
								// 更新this.imgList的引用
								this.imgList2[index] = res.fileID



								console.log("Image uploaded:", res.fileID);
								resolve(res); // 解决Promise
							},
							fail: (err) => {
								console.error("Failed to upload image:", err);
								reject(err); // 拒绝Promise
							}
						});
					});
				});

				// 返回一个处理所有Promise的Promise
				return Promise.all(promises);
			},

			DelImg(e) {

				this.imgList.splice(e.currentTarget.dataset.index, 1)



			},
			DelImg2(e) {

				this.imgList2.splice(e.currentTarget.dataset.index, 1)



			},
			ViewImage(e) {
				uni.previewImage({
					urls: this.imgList,
					current: e.currentTarget.dataset.url
				});
			},
			ViewImage2(e) {
				uni.previewImage({
					urls: this.imgList2,
					current: e.currentTarget.dataset.url
				});
			},
			/**
			 * 媒体查询 - 响应式处理一些东西
			 */
			testMediaQueryObserver() {
				this.mediaQueryOb = uni.createMediaQueryObserver(this)
				this.mediaQueryOb.observe({
						minWidth: 0, //页面最小宽度 0px
						maxWidth: 500 //页面宽度最大 500px
					},
					(matches) => {
						console.log('==== 开启媒体查询 :', matches)
						if (matches) {
							// 页面宽度在0-500px时
							this.toolbarConfig.iconColumns = 12
						} else {
							this.toolbarConfig.iconColumns = 16
						}
					}
				)
			},



			async create() {
				await this.uploadmsg()
				await this.uploadmsg2()
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/newlAbum',
					data: {
						openid: this.openid,
						name: this.title,
						cover: this.imgList2[0],
						content: this.content,
						photo: this.imgList
					},
					success: (res) => {
						console.log(res);
						this.LoadModal()
					}
				})

			},
			//后续上传

			Continue() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/uploadphotoContinue?_id=' +
						this.id + '&&imglist=' + this.imgList,
					success: (res) => {
						console.log(res);
					},
					fail: (err) => {
						console.log(err);
					}
				})
			}







		}
	}
</script>

<style lang="scss">
	.home {
		padding: 12px;
		box-sizing: border-box;
		height: calc(100vh - var(--window-top));
		// height: 100%;

		.header,
		.footer {

			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: space-evenly;
		}

		.header {
			// height: 20px;
		}

		.footer {
			position: absolute;
			top: 1000rpx;
			left: 560rpx;
		}

		.editor {
			// height: calc(100% - 100px);
			// height: 100%;
			// 吸顶
			position: sticky;
			top: var(--window-top);
			background-color: #ffffff;

		}

		.cu-form-group {
			width: 700rpx;
		}

		page {
			background-color: #FFF
		}
	}
</style>