<template>
	<view class="home" style="background-color: #FFF; ">

		<view class="" v-if="readOnly" style=" width: 740rpx;">
			<textarea name="" id="" cols="35" rows="18" @input="getconten"
				style="margin-left: 20rpx; margin-top: 30rpx; width: 660rpx;height: 300rpx;"
				placeholder="说点什么吧"></textarea>
			<view class="" style="width:740rpx;">
				<view style=" margin-left: -40rpx;position: absolute;  left: 44px;width:740rpx; ">
					<view class="grid col-4 grid-square" style="width: 700rpx;  ">
						<view class="bg-img" v-for="(item,index) in imgList" :key="index" @tap="ViewImage"
							:data-url="imgList[index]" style="height: 230rpx; width: 226rpx; margin-left: -15rpx;">
							<image :src="imgList[index]" mode="aspectFill"></image>
							<view class="cu-tag bg-red" @tap.stop="DelImg" :data-index="index">
								<text class='cuIcon-close'></text>
							</view>
						</view>
						<view class="solids" @tap="ChooseImage" v-if="imgList.length<9">
							<text class='cuIcon-cameraadd'></text>
						</view>


						<view class="">
							<view class="action" style="">
								{{imgList.length}}/9
							</view>


						</view>

					</view>
					<view class="">
						<view class="" style="display: flex;margin-top: 20rpx;">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

							</view>
							<view class="" style=" margin-left: 10rpx;display: flex;">
								<view class="">
									景点
								</view>
								<input type="text" placeholder="请输入出游景点" @input="getcity"
									style="margin-left: 30rpx;margin-top: -5rpx;" />
							</view>
						</view>
						<view class="" style="display: flex;">
							<view class=""
								style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 47rpx;">

							</view>
							<view class="" style="margin-top: 40rpx; margin-left: 20rpx; display: flex;">
								<view class="">
									文章标题
								</view>
								<input type="text" placeholder="请输入文章标题" @input="gettitle"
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

					</view>
				</view>
			</view>


			<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]" style="margin-left: -12rpx;">


				<button class="" @click="deliverofimg(0)"
					style="background-color:#fff;width: 402rpx; text-align: center; border-radius: 30rpx;">存草稿 </button>
				<button class="" @click="deliverofimg(1)"
					style="background-color:#cfedff ;width: 362rpx;text-align: center; ">发表</button>
				<view class="cu-load load-modal" v-if="loadModal">

					<view class="gray-text">发表中.....</view>
				</view>
			</view>



		</view>
		<!-- 		<view class="editor" v-if="!readOnly">
			<sp-editor :toolbar-config="toolbarConfig" :readOnly="readOnly" @input="inputOver" @upinImage="upinImage"
				@init="initEditor" @overMax="overMax" @exportHtml="exportHtml" @addLink="addLink"></sp-editor>



		</view> -->
		<!-- <view class="footer">
			<view>
				富文本输入
			</view>
			<! <switch  color="#FFCC33" style="transform:scale(0.7)；"/>// -->
		<!-- <switch color="#FFCC33" style="transform:scale(0.7)" :checked="!readOnly" @change="change" /> -->
		<!-- </view> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				editorIns: null,
				tripcity: '',
				loadModal: false,
				content: '',
				title: '',
				readOnly: true,
				toolbarConfig: {
					excludeKeys: ['direction', 'date', 'lineHeight', 'letterSpacing', 'listCheck'],
					iconSize: '20px',
					iconColumns: 10
				},
				openid: '',
				imgList: [],
				mediaQueryOb: null, // 响应式媒体查询
				id: '',
				index: 0,
				picker: ['自驾游', '自由行', '徒步', '亲子游', '露营', '穷游', '购物', '摄影', '人文', '活动'],
			}
		},
		mounted() {
			this.testMediaQueryObserver()
		},
		onLoad(e) {
			uni.setNavigationBarTitle({
				title: '轮播模式'
			})
			this.id = e._id
			if (this.id) {
				this.showdetail()
			}
			this.getStorageopenid()
		},
		destroyed() {
			this.mediaQueryOb.disconnect() //组件销毁时停止媒体查询监听
			this.mediaQueryOb = null
			console.log('==== destroyed :')
		},
		methods: {
			change() {
				this.readOnly = !this.readOnly;
				if (this.readOnly) {
					uni.setNavigationBarTitle({
						title: '轮播模式'
					})
				} else {
					uni.setNavigationBarTitle({
						title: '富文本模式'
					})
				}
			},
			PickerChange(e) {
				this.index = e.detail.value
			},
			gettitle(e) {
				this.title = e.detail.value
			},
			getcity(e) {
				this.tripcity = e.detail.value
			},
			getconten(e) {
				this.content = e.detail.value
			},
			//轮播式发表
			async deliverofimg(status) {
				await this.uploadmsg()
				if (this.id) {
					console.log('编辑');
					//编辑
					uni.request({
						method: 'POST',
						url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/addmyarticle',
						data: {

							avatar: this.imgList,
							_id: this.id,
							title: this.title,
							content: this.content,
							status: status,
							tripcity: this.tripcity,
							type: 1,
							style: this.index
						},
						success: (res) => {
							console.log(res);
							this.LoadModal(res.data.id, status)
						}

					})

				} else {
					uni.request({
						method: 'POST',
						url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/addmyarticle',
						data: {
							openid: this.openid,
							avatar: this.imgList,
							title: this.title,
							content: this.content,
							tripcity: this.tripcity,
							status: status,
							style: this.index
						},
						success: (res) => {
							console.log(res);
							console.log(res.data.id);
							this.LoadModal(res.data.id, status)
						}

					})
				}

			},
			LoadModal(e, status) {
				var id = e

				this.loadModal = true; // 显示加载模态框
				setTimeout(() => {
					this.loadModal = false; // 关闭加载模态框

					if (!this.loadModal) {
						if (status == 1) {
							uni.navigateTo({
								url: '/pages/articledetail/articledetail?id=' + id
							});
						} else {
							uni.switchTab({
								url: '/pages/first/first'
							})
						}

					}
				}, 2000); // 设置延迟时间为2000毫秒（2秒）
			},
			// 获取openid
			getStorageopenid() {
				const value = uni.getStorageSync('openid');
				if (!value) {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}
				this.openid = value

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
			showdetail() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/edit1?type=1&&_id=' +
						this.id,
					success: (res) => {
						console.log(res);
						this.imgList = res.data[0].avatar
						this.content = res.data[0].content
						this.title = res.data[0].title


					}
				})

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
			/**
			 * 获取输入内容
			 * @param {Object} e {html,text} 内容的html文本，和text文本
			 */
			inputOver(e) {
				console.log('==== inputOver :', e)
			},
			/**
			 * 超出最大内容限制
			 * @param {Object} e {html,text} 内容的html文本，和text文本
			 */
			overMax(e) {
				console.log('==== overMax :', e)
			},
			/**
			 * 编辑器就绪
			 * @param {Object} editor 编辑器实例，你可以自定义调用editor实例的方法
			 * @tutorial editor组件 https://uniapp.dcloud.net.cn/component/editor.html#editor-%E7%BB%84%E4%BB%B6
			 * @tutorial 相关api https://uniapp.dcloud.net.cn/api/media/editor-context.html
			 */
			initEditor(editor) {
				this.editorIns = editor // 保存编辑器实例
				this.preRender()
			},
			preRender() {
				// 初始化编辑器内容

				// setTimeout(() => {
				//   /**
				//    * 光标默认在第一个，所以默认会在最前面插入内容
				//    * 注意：
				//    * 由于官方editor组件在不同平台是基于各平台对应的富文本技术实现
				//    * 因此insertText方法可能存在在安卓app正常，但是其他平台在插入内容的时候会移动光标聚焦
				//    * 导致焦点回滚到视口处的问题，因此尽量避免初始化的时候使用insertText插入内容
				//    * 可使用setContents初始化内容代替，但是要注意的时，setContents会将所有内容整体初始化，而不是插入内容
				//    */
				//   this.editorIns.insertText({ text: 'Hello！' })
				// }, 1000)
			},
			/**
			 * 直接运行示例工程插入图片无法正常显示的看这里
			 * 因为插件默认采用云端存储图片的方式
			 * 以$emit('upinImage', tempFiles, this.editorCtx)的方式回调
			 * @param {Object} tempFiles
			 * @param {Object} editorCtx
			 */
			upinImage(tempFiles, editorCtx) {
				/**
				 * 本地临时插入图片预览
				 * 注意：这里仅是示例本地图片预览，因为需要将图片先上传到云端，再将图片插入到编辑器中
				 * 正式开发时，还请将此处注释，并解开下面 使用 uniCloud.uploadFile 上传图片的示例方法 的注释
				 * @tutorial https://uniapp.dcloud.net.cn/api/media/editor-context.html#editorcontext-insertimage
				 */
				// #ifdef MP-WEIXIN
				// 注意微信小程序的图片路径是在tempFilePath字段中
				editorCtx.insertImage({
					src: tempFiles[0].tempFilePath,
					width: '80%', // 默认不建议铺满宽度100%，预留一点空隙以便用户编辑
					success: function() {}
				})
				// #endif

				// #ifndef MP-WEIXIN
				editorCtx.insertImage({
					src: tempFiles[0].path,
					width: '80%', // 默认不建议铺满宽度100%，预留一点空隙以便用户编辑
					success: function() {}
				})
				// #endif

				/**
				 * 使用 uniCloud.uploadFile 上传图片的示例方法（可适用多选上传）
				 * 正式开发环境中，请将上面 本地临时插入图片预览 注释后，模仿以下写法
				 */
				// tempFiles.forEach(async (item) => {
				//   uni.showLoading({
				//     title: '上传中请稍后',
				//     mask: true
				//   })
				//   let upfile = await uniCloud.uploadFile({
				//     filePath: item.path,
				//     // 同名会导致报错 policy_does_not_allow_file_overwrite
				//     // cloudPath可由 想要存储的文件夹/文件名 拼接，若不拼文件夹名则默认存储在cloudstorage文件夹中
				//     cloudPath: `cloudstorage/${item.name}`,
				//     cloudPathAsRealPath: true
				//   })
				//   editorCtx.insertImage({
				//     src: upfile.fileID,
				//     width: '80%', // 默认不建议铺满宽度100%，预留一点空隙以便用户编辑
				//     success: function () {
				//       uni.hideLoading()
				//     }
				//   })
				// })
			},
			/**
			 * 导出
			 * @param {string} e 导出的html内容
			 */
			exportHtml(e) {
				uni.navigateTo({
					url: '/pages/out/out?htmlContent=' + encodeURIComponent(e), // 将HTML内容作为查询参数传递
					success: function() {
						console.log('页面导航成功');
					}
				});
			},
			/**
			 * 添加超链接
			 * @param {Object} e { text: '链接描述', href: '链接地址' }
			 */
			addLink(e) {
				console.log('==== addLink :', e)
			}
		}
	}
</script>

<style lang="scss">
	page {
		background-color: #fff;
	}

	.home {
		padding: 12px;
		box-sizing: border-box;
		// height: calc(100vh - var(--window-top));
		height: 100%;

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
			// background-color: #ffffff;

		}

		.cu-form-group {
			width: 700rpx;
		}

		.text {
			font-size: 12px;
			color: #666;
			margin-top: 5px;
		}

		.uni-px-5 {
			padding-left: 10px;
			padding-right: 10px;
		}

		.uni-pb-5 {
			padding-bottom: 10px;
		}

	}
</style>