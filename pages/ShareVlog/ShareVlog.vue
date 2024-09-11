<template>
	<view class="home" style="background-color: #FFF;">


		<view class="" v-if="readOnly" style=" width: 740rpx">
			<textarea name="" id="" cols="30" @input="getinput" rows="10"
				style="margin-left: 20rpx; margin-top: 30rpx; width: 660rpx;height: 300rpx;" placeholder="说点什么吧"
				@blur="getinput"></textarea>
			<view class="" style="width:740rpx;">
				<view style=" margin-left: -40rpx;position: absolute;  left: 44px;width:740rpx; ">
					<view class="grid col-4 grid-square" style="width: 700rpx; height: auto;;">
						<view class="bg-img" v-for="(item,index) in imgList" :key="index" @tap="ViewImage"
							:data-url="imgList[index]" style="height: 230rpx; width: 226rpx; margin-left: -15rpx;">
							<image :src="imgList[index]" mode="aspectFill"></image>
							<view class="cu-tag bg-red" @tap.stop="DelImg" :data-index="index">
								<text class='cuIcon-close'></text>
							</view>
						</view>

						<view class="solids" @tap="ChooseImage" v-if="imgList.length<1">
							<text class='cuIcon-cameraadd'></text>
						</view>
					</view>






					<view class="">
						<view class="" style="display: flex;margin-top: 20rpx;">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

							</view>
							<view class="" style=" margin-left: 10rpx;display: flex;">
								<view class="">
									请上传封面
								</view>

							</view>
						</view>
						<view class="" style="display: flex;margin-top: 30rpx;">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

							</view>
							<view class="" style=" margin-left: 10rpx;display: flex;">
								<view class="" style="overflow: hidden;text-overflow: ellipsis;">
									标题
								</view>
								<input type="text" placeholder="请输入标题" @input="getitle"
									style="margin-left: 30rpx;margin-top: -5rpx;" />
							</view>
						</view>
						<view class="cu-form-group margin-top" style="margin-left: -15rpx;">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-left: -20rpx;">

							</view>
							<view class="title" style="margin-left: 10rpx;">选择类型</view>
							<picker @change="PickerChange" :value="index" :range="picker">
								<view class="picker">
									{{index>-1?picker[index]:'呀呼~'}}
								</view>
							</picker>
						</view>



						<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]"
							style="margin-left: -12rpx;">


							<button class="" @click="deliver(0)"
								style="background-color:#fff;width: 402rpx; text-align: center; border-radius: 30rpx;">存草稿
							</button>
							<button class="" style="background-color:#cfedff ;width: 362rpx;text-align: center; "
								@click="deliver(1)">发&nbsp;&nbsp;表</button>
							<view class="cu-load load-modal" v-if="loadModal">

								<view class="gray-text">发表中.....</view>
							</view>
						</view>


					</view>

				</view>
			</view>

		</view>
		<view class="cu-load load-modal" v-if="loadModal">

			<view class="gray-text">发表中.....</view>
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
				title: '',
				nowTime: '',
				loadModal: false,
				openid: '',
				content: '',
				vlogURl: '',
				imgList: [],
				id: '',
				mediaQueryOb: null, // 响应式媒体查询
				index: 0,
				picker: ['江南水乡', '古镇漫游', '高山深涧', '革命圣地', ],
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
			this.vlogURl = e.url
			this.id = e._id
			if (this.id) {
				this.showdetail()
			}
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
			PickerChange(e) {
				this.index = e.detail.value
			},
			getitle(e) {
				this.title = e.detail.value
			},
			LoadModal() {
				this.loadModal = true; // 显示加载模态框
				setTimeout(() => {
					this.loadModal = false; // 关闭加载模态框

					if (!this.loadModal) {
						uni.switchTab({
							url: '/pages/guanzhu/guanzhu'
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
			uploadmsg() {

				let promises = this.imgList.map((filePath, index) => {
					return new Promise((resolve, reject) => {
						// 
						uniCloud.uploadFile({
							filePath: filePath,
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
			DelImg(e) {

				this.imgList.splice(e.currentTarget.dataset.index, 1)



			},
			ViewImage(e) {
				uni.previewImage({
					urls: this.imgList,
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


			async deliver(status) {
				await this.uploadmsg()
				this.loadModal = true;
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // y:年 m:月 d:日 h:时 i:分 s:秒 中间的分割符号可更改

				this.nowTime = timeStr.split(',')[0];
				if (this.nowTime) {
					if (this.id) {
						uni.request({
							method: 'POST',
							url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/addvlog ",
							data: {

								vlogurl: this.vlogURl,
								imgList: this.imgList,
								title: this.title,
								content: this.content,
								time: this.nowTime,
								status: status,
								type: this.index,
								_id: this.id
							},
							success: (res) => {
								this.loadModal = false;
								console.log(res);
								uni.switchTab({
									url: "/pages/wheretogo/wheretogo"
								})

								// this.LoadModal()

							}
						})
					} else {
						uni.request({
							method: 'POST',
							url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/addvlog ",
							data: {
								openid: this.openid,
								vlogurl: this.vlogURl,
								imgList: this.imgList,
								title: this.title,
								content: this.content,
								time: this.nowTime,
								status: status
							},
							success: (res) => {
								this.loadModal = false;
								console.log(res);
								uni.switchTab({
									url: "/pages/wheretogo/wheretogo"
								})

								// this.LoadModal()

							}
						})
					}


				}


			},
			showdetail() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/edit1?type=3&&_id=' +
						this.id,
					success: (res) => {
						console.log(res);
						this.imgList = res.data[0].imgList
						this.content = res.data[0].content
						this.title = res.data[0].title
						this.vlogURl = res.data[0].vlogURl



					}
				})

			},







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