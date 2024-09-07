<template>
	<view @mousedown="mouseDown" @mouseup="mouseUp" @mouseout="mouseUp" @touchstart="mouseDown" @touchend="mouseUp"
		@touchcancel="mouseUp" id="k-container-id"
		style="height: 100vh;position: relative;width: 750rpx;overflow: hidden; ">
		<swiper class="imgDetails" style="z-index: 2;position: absolute;top: 0;left: 0;bottom: 0;right: 0;"
			@change="change" :current="current" :vertical="true" :autoplay="false" @transition="transition">
			<swiper-item style="position: relative;" class="imgDetails" v-for="(item,index) in  videolist" :key="index"
				data-index="index">
				<image class="imgmh" :src="item.pae"></image>
				<template>

					<view @click="toPlay(item)" class="fgc" v-if="!isPlay">
						<!-- <image style="width: 26px;" mode="widthFix" src="../../static/stop.png"></image> -->
					</view>
					<video @play="play" @pause="pause" v-if="index == current" :autoplay="true" :ref="'a'+item.index"
						class="video imgx" loop :show-center-play-btn="false" :controls="false"
						:enable-progress-gesture="false" :src="item.vlogurl" :show-fullscreen-btn="false"
						style="width: 750rpx;height: 100vh;align-items: center;" mode="widthFix" id="myVideo"
						:danmu-list="danmuList" :enable-danmu="true" :danmu-btn='true'>
						<cover-view @click="isDrawerShow=false" @tap.stop="" style="height: 500rpx;">
							<view class="" @click="returnA"
								style="margin-top: 0rpx;position: absolute;top: 40rpx;left: 10rpx;">
								<image src="/static/images/上一步.png" mode=""
									style="width: 85rpx;height: 85rpx;margin-left: 0rpx;">
								</image>
							</view>
						</cover-view>
						<cover-view>

						</cover-view>

						<cover-view v-for="(itemINfo,index2) in alluserInfo" :key="index2">
							<cover-view v-if="item.openid===itemINfo.openid">
								<cover-view class="controls-title">
									<cover-view style="padding-left: 17rpx;position: absolute;bottom: 67%;">
										@{{itemINfo.nickName}}
									</cover-view>
									<cover-view
										style="padding-left: 17rpx;padding-top: 10rpx;position: absolute;bottom: 49%;">
										{{item.title}}
									</cover-view>
									<cover-view
										style="padding-left: 17rpx;padding-top: 10rpx;position: absolute;bottom: 30%;">
										{{item.time}}
									</cover-view>
								</cover-view>
								<cover-view class="controls-but">
									<cover-view>
										<cover-image class="imngs" mode="aspectFill" :src="itemINfo.avatarUrl">
										</cover-image>
									</cover-view>
									<!-- 点赞 -->
									<cover-view @click="givelike" :data-authoropenid="item.openid"
										:data-vlogid="item._id">
										<uni-icons :type="item.islike ? 'hand-up-filled' : 'hand-up'" color="#ff6f43"
											size="34"></uni-icons>
										<view class="">
											{{item.like}}
										</view>

									</cover-view>
									<!-- 评论 -->
									<cover-view @click="isDrawerShow=true">
										<uni-icons type="chat-filled" color="#ffffff" size="34"></uni-icons>
										<view class="">
											{{item.comment}}
										</view>

									</cover-view>
									<!-- 收藏 -->
									<cover-view @click="collectVlog" :data-vlogid="item._id">
										<uni-icons :type="item.iscollect ? 'star-filled' : 'star'" color="#ffbb4c"
											size="34"></uni-icons>
										<view class="">
											{{item.collect}}
										</view>

									</cover-view>
								</cover-view>
							</cover-view>
						</cover-view>
					</video>
					<!-- #ifndef MP-ALIPAY -->
					<!-- 弹幕 -->
					<!-- 	<cover-view v-if="!isDrawerShow" class=""
						style="position: absolute;bottom: 30rpx;display: flex;margin-left: 30rpx;">
						<view class="uni-list-cell">

							<view class="" style="display: flex; ">
								<view class=""
									style="background-color: gainsboro;border-radius: 20rpx;height: auto; width: 80%;border: #fff solid 1rpx;">
									<input v-model="danmuValue" class="uni-input" type="text"
										style="margin-top: 5rpx;height: auto; width: 80%; ;" placeholder="在此处输入弹幕内容" />
								</view>

								<button @click="sendDanmu" size="mini" plain class=""
									style="width: 130rpx;margin-left: 10rpx;border-radius: 20rpx;background-color: lightsteelblue;color: #fff;">发送</button>
							</view>
						</view>
					</cover-view> -->
					<!-- 抽屉容器，放评论 -->
					<view class="drawer" :class="{'show':isDrawerShow}">
						<!-- 内容容器  允许滚动-->
						<view class="drawer-content" @click.stop><!-- 阻止事件冒泡 -->

							<view v-for="(comment, index3) in Comment" :key="index3" style="margin-bottom: 50rpx;">
								<view class="" v-if="comment.id===item._id">
									<view class="" v-for="(userInfo,index4) in alluserInfo" :key="index4">
										<view class="" v-if="comment.openid===userInfo.openid">
											<!--  -->
											<view class="" v-if="comment.openidA"
												v-for="(iteminfo2,indexinfo2) in alluserInfo || []" :key="indexinfo2">
												<view class="" style="display: flex;margin-top: 27rpx; width: 100%; ">

													<view class="cu-item" style="display: flex;">
														<view class="cu-avatar round lg"
															:style="[{ backgroundImage:'url(' + userInfo.avatarUrl+ ')' }]">
														</view>
														<view class="text-cut"
															style="margin-left: 25rpx; color: gray;font-size: 25rpx;">
															{{userInfo.nickName}}
														</view>
														<view class=""
															style="display: flex;margin-top: 50rpx;margin-left: -160rpx;">
															<view class="" style="width: 350rpx;" @click="reply"
																:data-openida="userInfo.openid" @touchstart="Touchstart"
																@touchend="Touchend" :data-nickname="userInfo.nickName"
																data-target="ChooseModal">
																@{{iteminfo2.nickName}} &nbsp;{{comment.comment}}
															</view>
															<view class=""
																style="color: gray;font-size: 20rpx;width: 80rpx;margin-left: 40rpx;margin-top: 10rpx;">
																回复
															</view>
															<image src="/static/images/点赞.png" mode=""
																@click="likeComment" :data-commentid="comment._id "
																:data-articleid="item._id "
																:data-authoropenid="item.openid "
																style="width: 50rpx;height: 50rpx;margin-left: 40rpx;margin-top: -10rpx;">
															</image>{{comment.like}}
														</view>
														<view class="cu-modal bottom-modal"
															:class="modalName=='ChooseModal'?'show':''"
															@tap="hideModal">
															<view class="cu-dialog" @tap.stop="">
																<view class="cu-bar bg-white">
																	<view class="action text-blue" @tap="hideModal">取消
																	</view>
																	<!-- <view class="action text-blue" @tap="hideModal" @click="makesure" >确定</view> -->
																</view>
																<view class="grid col-3 padding-sm">
																	<view v-for="(checkbox,index) in checkbox"
																		class="padding-xs" :key="index"
																		style="margin-left: 80rpx;">
																		<button class="cu-btn blue lg block"
																			:class="checkbox.checked?'bg-blue':'line-blue'"
																			@click="makesure"
																			style="text-align: justify;"
																			@tap="ChooseCheckbox"
																			:data-value="checkbox.value"
																			:data-id="item._id"
																			:data-commentid="comment._id"
																			:data-openidA="userInfo.openid"
																			:data-nickname="userInfo.nickName">
																			{{checkbox.name}}
																			<view class="cu-tag sm round"
																				:class="checkbox.checked?'bg-white text-blue':'bg-blue'"
																				v-if="checkbox.hot">HOT</view>
																		</button>
																	</view>
																</view>
															</view>
														</view>

													</view>




												</view>

											</view>
											<view class="" v-else>
												<view class="" style="display: flex;margin-top: 27rpx; width: 100%; ">

													<view class="cu-item" style="display: flex;">
														<view class="cu-avatar round lg"
															:style="[{ backgroundImage:'url(' + userInfo.avatarUrl+ ')' }]">
														</view>
														<view class="text-cut"
															style="margin-left: 25rpx; color: gray;font-size: 25rpx;">
															{{userInfo.nickName}}
														</view>
														<view class=""
															style="display: flex;margin-top: 50rpx;margin-left: -160rpx;">
															<view class="" style="width: 350rpx;" @click="reply"
																:data-openida="userInfo.openid"
																:data-nickname="userInfo.nickName"
																@touchstart="Touchstart" @touchend="Touchend"
																data-target="ChooseModal">
																{{comment.comment}}
															</view>
															<view class=""
																style="color: gray;font-size: 20rpx;width: 80rpx;margin-left: 40rpx;margin-top: 10rpx;">
																回复
															</view>
															<image src="/static/images/点赞.png" mode=""
																@click="likeComment" :data-commentid="comment._id "
																:data-articleid="item._id "
																:data-authoropenid="item.openid "
																style="width: 50rpx;height: 50rpx;margin-left: 40rpx;margin-top: -10rpx;">
															</image>{{comment.like}}
														</view>
														<view class="cu-modal bottom-modal"
															:class="modalName=='ChooseModal'?'show':''"
															@tap="hideModal">
															<view class="cu-dialog" @tap.stop="">
																<view class="cu-bar bg-white">
																	<view class="action text-blue" @tap="hideModal">取消
																	</view>
																	<!-- <view class="action text-blue" @tap="hideModal" @click="makesure" >确定</view> -->
																</view>
																<view class="grid col-3 padding-sm">
																	<view v-for="(checkbox,index) in checkbox"
																		class="padding-xs" :key="index"
																		style="margin-left: 80rpx;">
																		<button class="cu-btn blue lg block"
																			:class="checkbox.checked?'bg-blue':'line-blue'"
																			@click="makesure"
																			style="text-align: justify;"
																			@tap="ChooseCheckbox"
																			:data-value="checkbox.value"
																			:data-id="item._id"
																			:data-commentid="comment._id"
																			:data-openida="userInfo.openid"
																			:data-nickname="userInfo.nickName">
																			{{checkbox.name}}
																			<view class="cu-tag sm round"
																				:class="checkbox.checked?'bg-white text-blue':'bg-blue'"
																				v-if="checkbox.hot">HOT</view>
																		</button>
																	</view>
																</view>
															</view>
														</view>

													</view>




												</view>
											</view>

										</view>
									</view>
								</view>

							</view>
							<!-- 输入评论 -->
							<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]">
								<view class="" style="height: 60rpx;width: 700rpx; margin-left: 20rpx;display: flex;">
									<view class=""
										style="width: 630rpx;border: darkgrey solid 1rpx ; border-radius: 20rpx;">
										<input class="solid-bottom" :adjust-position="false" :focus="false"
											maxlength="300" cursor-spacing="10" @input="getcontent" :value="comment"
											placeholder="分享你的观点~" style="margin-top: -6rpx;"></input>
									</view>

									<view class="">

										<view @click="addcomment" :data-item="item"
											style="font-size: 26rpx; margin-left: 7rpx;border: lightsteelblue 1rpx solid;font-size: 27rpx;width: 90rpx;text-align: center;border-radius: 30rpx;margin-top: 10rpx;">
											发送</view>
									</view>


								</view>

								<view class="" style="margin-left: -300rpx;">

								</view>



							</view>

						</view>




					</view>
					<!-- #endif -->
				</template>
			</swiper-item>
		</swiper>
		<view v-if="current==0" :style="'top:'+ tops +'px'" style="position: absolute;left: 0;text-align: center;
			z-index: 1;line-height: 30px;right: 0;">
			<view style="">{{tops>50?'释放刷新':'下拉刷新'}}</view>
		</view>
		<view style="position: absolute;left: 0;text-align: center;
			z-index: 1;line-height: 30px;right: 0;bottom: 20px;">
			<view style="">没有更多数据了</view>
		</view>


	</view>
</template>

<script>
	import getdateTime from '../../common/getdateTime.js'
	import request from '../../common/request.js';
	export default {


		data() {
			return {
				nowTime: '',
				isDrawerShow: false, //控制抽屉
				Comment: [],
				comment: '',
				openid: '',
				scale: 0.5,
				PageWidtht: 0,
				alluserInfo: [],
				PageHidtht: 0,
				statusBarHeight: 0,
				current: 0,
				videolist: [],
				toUser: {
					nickName: '监控视频'
				},

				pageSize: 15,
				page: 1,
				tops: -30,
				isPlay: false,
				moveright: 0,
				isNode: true,
				touches: {
					isShow: true,
					clientX: 0,
					clientY: 0,
				},
				id: '',
				index: '',
				// danmuList: [{
				// 		text: '第 1s 出现的弹幕',
				// 		color: '#ff0000',
				// 		time: 1
				// 	},
				// 	{
				// 		text: '第 3s 出现的弹幕',
				// 		color: '#ff00ff',
				// 		time: 3
				// 	}
				// ],
				// danmuValue: '',
				mycollect: [],
				mylike: [],
				modalName: '',
				openidA: '',
				islike: false,
				checkbox: [{
					value: 0,
					name: '回复',
					checked: false,
					hot: false,
				}, {
					value: 1,
					name: '删除',
					checked: false,
					hot: false,
				}],

			}
		},
		onLoad(e) {
			this.getuserInfo()
			this.getStorageopenid()
			this.getAllcomment()
			console.log(e);
			this.id = e.id;
			this.getAvlog();
			this.getMylike()
			this.getMycollect()
			// this.getList()
			let that = this
			uni.getSystemInfo({
				success: function(e) {
					console.log(e);
					that.statusBarHeight = e.statusBarHeight
					// #ifdef APP-PLUS
					that.PageWidtht = e.screenWidths
					that.PageHidtht = e.screenHeight
					// #endif	

					// #ifdef H5
					that.PageWidtht = e.windowWidth
					that.PageHidtht = e.windowHeight
					// #endif

				}
			})

		},

		// 弹幕需要
		onReady() {
			// #ifndef MP-ALIPAY
			this.videoContext = uni.createVideoContext('myVideo')
			// #endif
		},
		mounted() {
			// #ifdef H5
			let con = document.getElementById('k-container-id');
			con.ontouchmove = function(e) {
				e.preventDefault();
			}
			// #endif
		},

		methods: {
			likeComment(e) {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				console.log(e);
				this.nowTime = timeStr.split(',')[0];
				var commentId = e.currentTarget.dataset.commentid;
				var authoropenid = e.currentTarget.dataset.authoropenid;
				var articleId = e.currentTarget.dataset.articleid
				console.log(commentId);
				console.log(authoropenid);
				console.log(articleId);
				var like = 0;
				console.log("开始请求");
				const options = {
					url: '/likeComment', // 请求的URL
					method: 'POST', // 请求方法，假设为GET
					data: {
						commentId: commentId, //所评论的id
						articleId: articleId,
						authoropenid: authoropenid,
						openid: this.openid,
						msg: '点赞了你的评论',
						time: this.nowTime,
						comment: '',
						type: 2,

					},
					success: (res) => {
						console.log(res);
						this.getAllcomment()
					},
					fail: (error) => {
						// 请求失败处理
						console.error('请求失败：', error);
					}
				};

				// 调用 request 函数发送请求
				request(options);

			},
			//我的信息
			getStorageopenid() {
				const value = uni.getStorageSync('openid');
				// console.log(value);
				this.openid = value
			},
			returnA() {
				var pages = getCurrentPages(); // 当前页
				var prevPage = pages[pages.length - 2]; //上个页面
				uni.navigateBack({
					delta: 1,
					success() {
						// 使用 $vm 监听调用 上一页面的 list() 方法
						console.log('成功');
					}
				})
			},
			// 获取我的点赞信息
			getMylike() {
				// 点赞时

				let that = this
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/judgevolglikeson',
					data: {
						openid: this.openid
					},
					success: (res) => {
						// console.log(res);
						that.mylike = res.data.like


						that.videolist.forEach(videolist => {
							// 假设初始状态为未点赞
							videolist.islike = false;

							// 检查是否存在于 res.data 中的点赞记录
							const likeExists = that.mylike.some(like => like.id === videolist._id);
							if (likeExists) {
								videolist.islike = true;
							}
						});


					},


				})


			},
			// 获取我的点赞信息
			getMycollect() {
				// 点赞时

				let that = this
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/judgevolglikeson',
					data: {
						openid: this.openid
					},
					success: (res) => {
						// console.log(res);

						that.mycollect = res.data.collect



						this.videolist.forEach(videolist => {
							videolist.iscollect = false;
							const lcollectExists = that.mycollect.some(collect => collect.id ===
								videolist
								._id);
							if (lcollectExists) {
								videolist.iscollect = true;
							}
						})
					},


				})


			},

			// 获取点击的视频
			getAvlog() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getAvlog?_id=' + this
						.id,
					success: (res) => {
						this.videolist = res.data.data
						this.getvlog()
					},
					fail: (err) => {
						console.log(err);
					}
				})
			},
			getvlog() {
				let that = this;
				uni.request({
					method: 'POST',
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/vlog/get",
					success: (res) => {
						console.log(res);
						// 将获取到的视频数据遍历并添加到 videolist 中
						res.data.forEach(video => {
							if (video._id !== this.id) {
								that.videolist.push(video);
								this.getMylike()
								this.getMycollect()
							}

						});
					},
					fail: (err) => {
						console.error("请求失败:", err);
					}
				});
			},



			change(e) {
				this.current = e.target.current || e.currentTarget.current || 0;
				let amount = this.videolist.length
				// 自动播放

				let that = this
				// 使用 $nextTick 等待 DOM 更新后再执行后续操作
				// this.$nextTick(function() {
				// 	that.$refs[this.current][0].play()
				// })
				this.touches.isShow = true
				// 输出当前播放视频的索引、视频列表长度和 isNode 状态
				console.log(this.current, amount, this.isNode)
				// 如果当前播放视频是倒数第二个且 isNode 为真，则加载更多视频
				if (this.current > (amount - 2) && this.isNode) { //还有两条时自动加载
					console.log('触底加载')
					this.getvlog()
				}
			},
			//  固定方法，实现暂停，播放，左滑右滑，显示弹框，关闭弹框
			close() {


				if (this.moveright > 50) {
					// 执行页面跳转
					uni.navigateTo({
						url: '/pages/userdetail/userdetail'
					});
					console.log("111");
				} else {

				}

			},


			open() {
				// 通过组件定义的ref调用uni-popup方法 ,如果传入参数 ，type 属性将失效 ，仅支持 ['top','left','bottom','right','center']
				this.$refs.popup.open()
			},
			toPlay(item) {

				this.$refs[item][item.index].play()
			},
			toPause(item) {
				console.log(item);
				this.$refs[item][item.index].pause()
				this.isPlay = false
			},
			transition(e) {
				this.tops = -e.detail.dy - 30
			},
			play() {
				this.isPlay = true
			},
			pause() {
				this.isPlay = false
			},
			mouseDown(e) {
				let pas = {}
				if (e.changedTouches && e.changedTouches.length > 0) {
					pas = e.changedTouches[0]
				} else {
					pas = e
				}
				this.touches.clientX = pas.clientX
				this.touches.clientY = pas.clientY
			},
			mouseUp(e) {
				let pas = {}
				if (e.changedTouches && e.changedTouches.length > 0) {
					pas = e.changedTouches[0]
				} else {
					pas = e
				}
				let x = this.touches.clientX - pas.clientX
				this.moveright = this.touches.clientX - pas.clientX
				let y = this.touches.clientY - pas.clientY
				if (y < 50 && y > -50 && this.isPlay) { // 拖动范围内
					if (x > 100) {
						console.log('100--------------------')
						this.touches.isShow = true
					}
					if (x < -100) {
						console.log('-100--------------------')
						this.touches.isShow = false
					}
				}
				if (this.current == 0 && this.tops > 50) {
					console.log('去刷新--------------------')
					this.getvlog()
				}
			},
			// 发弹幕
			// sendDanmu: function() {
			// 	this.videoContext.sendDanmu({
			// 		text: this.danmuValue,
			// 		color: this.getRandomColor()
			// 	});
			// 	this.danmuValue = '';
			// },
			// videoErrorCallback: function(e) {
			// 	uni.showModal({
			// 		content: e.target.errMsg,
			// 		showCancel: false
			// 	})
			// },
			// // 获取随机颜色
			// getRandomColor: function() {
			// 	const rgb = []
			// 	for (let i = 0; i < 3; ++i) {
			// 		let color = Math.floor(Math.random() * 256).toString(16)
			// 		color = color.length == 1 ? '0' + color : color
			// 		rgb.push(color)
			// 	}
			// 	return '#' + rgb.join('')
			// },
			//获取用户信息
			getuserInfo() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallvloguser',
					success: (res) => {
						console.log(res);
						this.alluserInfo = res.data.data.users
					}
				})
			},
			//点赞视频
			givelike(e) {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr.split(',')[0];
				// console.log(e);
				var authoropenid = e.currentTarget.dataset.authoropenid
				var vlogid = e.currentTarget.dataset.vlogid
				const options = {
					url: '/givevloglike', // 请求的URL
					method: 'POST', // 请求方法，假设为GET
					data: {
						openid: this.openid,
						authoropenid: authoropenid,
						vlogid: vlogid,
						time: this.nowTime
					},
					success: (res) => {
						console.log(res);
						this.videolist = res.data.vlog.data
						this.getMylike()
					},
					fail: (error) => {
						// 请求失败处理
						console.error('请求失败：', error);
					}
				};

				// 调用 request 函数发送请求
				request(options);


			},
			// 收藏
			collectVlog(e) {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr.split(',')[0];
				var vlogid = e.currentTarget.dataset.vlogid
				const options = {
					url: '/collectionVlog', // 请求的URL
					method: 'POST', // 请求方法，假设为GET
					data: {
						openid: this.openid,
						time: this.nowTime,
						vlogid: vlogid
					},
					success: (res) => {
						console.log(res);
						this.videolist = res.data.data.vlog.data
						this.getMycollect()
					},
					fail: (error) => {
						// 请求失败处理
						console.error('请求失败：', error);
					}
				};

				// 调用 request 函数发送请求
				request(options);


			},
			// 获取所有评论
			getAllcomment() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallVlogcomment',
					success: (res) => {
						this.Comment = res.data.data
					}
				})
			},
			getcontent(e) {
				this.comment = e.detail.value
				if (!this.comment) {
					this.openidA = ''
				}
			},
			// 评论

			addcomment(e) {
				var vlog = e.currentTarget.dataset.item;
				var timeStr = getdateTime.dateTimeStr('y-m-d h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr;
				console.log(this.nowTime);

				var content1 = this.comment.split(' ')[1]





				if (this.openidA) {

					// console.log(content);
					// 表示回复


					const options = {
						url: '/addVlogComment', // 请求的URL
						method: 'POST', // 请求方法，假设为GET
						data: {
							openid: this.openid,
							openidA: this.openidA,
							authoropenid: vlog.openid,
							vlogid: vlog._id,
							comment: content1,
							time: this.nowTime
						},
						success: (res) => {

							this.openidA = ''
							this.Comment = res.data.data.comment.data
							this.videolist = res.data.data.vlog.data
							this.comment = ''
						},
						fail: (error) => {
							// 请求失败处理
							console.error('请求失败：', error);
						}
					};

					// 调用 request 函数发送请求
					request(options);



				} else {
					const options = {
						url: '/addVlogComment', // 请求的URL
						method: 'POST', // 请求方法，假设为GET
						data: {
							openid: this.openid,
							authoropenid: vlog.openid,
							vlogid: vlog._id,
							comment: this.comment,
							time: this.nowTime
						},
						success: (res) => {
							console.log(res);
							this.Comment = res.data.data.comment.data
							this.videolist = res.data.data.vlog.data
							this.comment = ''
						},
						fail: (error) => {
							// 请求失败处理
							console.error('请求失败：', error);
						}
					};

					// 调用 request 函数发送请求
					request(options);

				}


			},
			// 回复评论
			reply(e) {

				// this.content = e.detail.value.split(' ')[1];
				// console.log(this.content);

				this.openidA = e.currentTarget.dataset.openida
				let nickname = e.currentTarget.dataset.nickname;
				this.comment = '@' + nickname
				// this.deliverComment(openidA)


			},
			hideModal(e) {
				this.modalName = null
				this.isLongPress = false;
				console.log(e);

			},
			ChooseCheckbox(e) {
				let items = this.checkbox;
				let values = e.currentTarget.dataset.value;
				console.log(e);
				for (let i = 0, lenI = items.length; i < lenI; ++i) {
					if (items[i].value == values) {
						items[i].checked = !items[i].checked;
						break
					}
				}
			},
			// 删除评论//长按事件
			longpress(modalName) {
				console.log('长按事件');
				this.modalName = modalName;
				this.isLongPress = true; // 标记为长按

			},
			makesure(e) {
				console.log(e);
				var value = e.currentTarget.dataset.value;
				var commentID = e.currentTarget.dataset.commentid;
				var openidA = e.currentTarget.dataset.openida;
				console.log("id", e.currentTarget.dataset.id);
				var id = e.currentTarget.dataset.id;
				let nickname = e.currentTarget.dataset.nickname;
				// 回复
				if (value === 0) {
					console.log("回复");
					this.modalName = '',
						this.comment = '@' + nickname
					// this.deliverComment(openidA)
					this.openidA = openidA
				} else {
					if (this.openid != openidA) {
						uni.showToast({
							icon: 'none',
							title: '只能删除自己的评论',

						})

						return 0;
					}
					//查看
					this.hideModal()
					console.log(id);
					console.log(commentID);

					console.log('长按事件');
					const options = {
						url: '/delectComment', // 请求的URL
						method: 'POST', // 请求方法，假设为GET
						data: {
							id: commentID,
							_id: id,
							type: 2
						},
						success: (res) => {
							console.log(res);
							this.getAllcomment()
							this.getvlog()
							uni.showToast({
								icon: 'none',
								title: '删除成功',

							})
						},
						fail: (error) => {
							// 请求失败处理
							console.error('请求失败：', error);
						}
					};

					// 调用 request 函数发送请求
					request(options);


				}
			},




			Touchstart(e) {
				var modalName = e.currentTarget.dataset.target;
				var commentID = e.currentTarget.dataset.commentid;
				var id = e.currentTarget.dataset.id;
				console.log(e);
				this.timer = setTimeout(() => {
					this.longpress(modalName);
					this.nav = false;
				}, 2000);
			},

			Touchend() {
				clearTimeout(this.timer);

				this.nav = true; // 重置导航标志位
			},
		}
	}
</script>

<style lang="scss" scoped>
	.scroll-view-item {
		height: 45vh;
	}

	.uni-bg-green {
		background-color: #f55;
	}



	.video {
		position: relative;

		.controls-hader {
			position: absolute;
			top: 0;
			color: #fff;
			left: 0;
			right: 0;
			width: 750rpx;
			background-color: rgba(0, 0, 0, .3);
			color: #fff;
			height: 80rpx;
			display: flex;
			justify-content: center;
			align-items: center;
		}

		.controls-title {
			position: absolute;
			top: 1100rpx;
			bottom: 50rpx;
			color: #fff;
			padding: 0 25rpx;
			left: 0;
			width: 600rpx;
			line-height: 45rpx;
			font-size: 32rpx;
			font-weight: 600;

			view {
				display: inline-block;
			}
		}

		.controls-but {
			position: absolute;
			bottom: 70rpx;
			color: #fff;
			padding: 0 25rpx;
			right: 0;
			text-align: center;
			color: #fff;
			width: 100rpx;

			.imngs {
				border-radius: 50%;
				width: 80rpx;
				height: 80rpx;
				border: 4rpx solid #fff;
			}

			view {
				margin-bottom: 20rpx;
			}
		}

		cover-view {
			word-break: break-all;
			word-wrap: break-word;
			white-space: pre-line;
		}
	}

	.rights {
		position: absolute;
		right: 20rpx;
		bottom: 100rpx;
		text-align: center;

		view {
			margin-bottom: 20rpx;
		}
	}

	.hader {
		position: absolute;
		left: 0;
		top: 0;
		z-index: 3;
		width: 750rpx;
		background-color: rgba(0, 0, 0, .3);
		color: #fff;
		height: 80rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.imgmh {
		display: block;
		width: 100%;
		height: 100%;
		box-sizing: content-box;
		padding: 40px 30px;
		position: absolute;
		z-index: -1;
		top: -40px;
		left: -30px;
		filter: blur(20px);
	}

	.fgc {
		position: fixed;
		z-index: 1;
		top: 0;
		left: 0;
		bottom: 0;
		right: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: rgba(0, 0, 0, .3);
	}

	.imgDetails {
		width: 750rpx;
		height: calc(100vh);
	}

	.content {
		display: flex;
		flex-direction: column;
		text-align: center;
		align-content: center;
		background: #f5f5f9;
		height: 1600rpx;
	}



	.order-map {
		width: 100%;
		height: 100%;
	}

	.order-box {
		position: fixed;
		bottom: 0rpx;
		left: 0rpx;
		width: 100%;
		//height: 435rpx;
		text-align: left;
		background-color: #FFFFFF;
		border-top-right-radius: 10rpx;
		border-top-left-radius: 10rpx;
		box-sizing: border-box;
		padding: 18rpx;
		padding-bottom: 80rpx;
		box-shadow: 0 9.375rpx 28.125rpx 9.375rpx rgba(106, 66, 0, 0.2);



		/*box-shadow: 0 9.375rpx 28.125rpx 9.375rpx rgba(106, 66, 0, 0.2);*/
		.search-start {


			.start-name {
				width: 550rpx;
				padding-left: 10rpx;
				overflow: hidden;
				/*文本不会换行*/
				white-space: nowrap;
				/*当文本溢出包含元素时，以省略号表示超出的文本*/
				text-overflow: ellipsis;
			}

			.custom-style {
				margin-right: 10rpx;
				border-radius: 6rpx;
				border: 1rpx solid #ebedf0;
				font-size: 24rpx;
				padding: 8rpx 24rpx;

				&:last-child {
					margin-right: 0;
				}

				&.active {
					color: #FFFFFF;
					background-color: #ffa602;
					border-color: #ffa602;
				}
			}
		}

		.search-box {
			background-color: #f3f3f3;
			border-radius: 36rpx;
			height: 80rpx;
			display: flex;
			justify-content: flex-start;
			align-items: center;
			box-sizing: border-box;
			padding: 0 25rpx;

			.search-placeholder {
				font-size: 28rpx;
				color: #bbb9b9;
				padding-left: 15rpx;
			}
		}
	}

	.addH {
		height: 420rpx;
		/*+100*/
	}

	.row {
		display: flex;
		flex-direction: row;
	}

	.bot {
		margin-bottom: 10rpx;
	}

	.license {
		position: relative;
		left: 30rpx;
		height: 110rpx;
		font-weight: bold;
		font-size: 38rpx;
		line-height: 130rpx;
		letter-spacing: 1.125rpx;

	}

	.time-icon {
		height: 16rpx;
		width: 16rpx;
		position: relative;
		left: 190rpx;
		top: 59rpx;
	}

	.time-text {
		height: 110rpx;
		line-height: 130rpx;
		position: relative;
		left: 200rpx;
		font-size: 30rpx;
		color: #666666;
		/* border: 0.01rem solid #555555; */
	}

	.route-icon {
		height: 12rpx;
		width: 12rpx;
		position: relative;
		left: 42rpx;
		top: 30rpx;
	}

	.route-text {
		height: 65rpx;
		width: 478rpx;
		line-height: 65rpx;
		position: relative;
		left: 50rpx;
		font-size: 30rpx;
		color: #666666;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

	}

	.amt-box {
		width: calc(100% - 558rpx);
		margin-left: 40rpx;
		display: flex;
		flex-direction: row;
		justify-content: flex-start;
		align-items: center;

	}

	.amt-icon {
		margin-top: 5rpx;
		line-height: 65rpx;
		height: 20rpx;
		width: 20rpx;
	}

	.amt {
		margin-left: 10rpx;
		line-height: 65rpx;

		/*line-height: 80rpx;*/
		font-size: 30rpx;
		color: #666666;
	}

	.todo {
		position: relative;
		height: 165rpx;
		width: 640rpx;
		margin-left: 30rpx;
		border-top: 0.375rpx solid #E9EAEC;
	}

	.todo-item {
		height: 100%;
		width: 50%;
		text-align: center;
		align-content: center;
		/* border: 0.01rem solid #555555; */
	}

	.todo-item>image {
		height: 60rpx;
		width: 60rpx;
		margin-top: 30rpx;
	}

	.todo-item>view {

		font-size: 30rpx;
		letter-spacing: 0.375rpx;
		/* border: 0.01rem solid #555555; */
	}

	.drawer {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		top: unset;
		height: 60vh;
		/* 抽屉高度设置为视口高度的60% */
		background-color: rgba(0, 0, 0, 0.5);
		transition: transform 0.3s;
		transform: translateY(100%);
	}

	.drawer.show {
		transform: translateY(0);
	}

	.drawer-content {
		height: calc(100% - 20px);
		/* 减去边框或内边距的高度 */
		overflow-y: auto;
		/* 允许垂直滚动 */
		background-color: #FFFFFF;
		border-top-left-radius: 10px;
		border-top-right-radius: 10px;
		padding: 10px;
		/* 内边距 */
		box-sizing: border-box;
		/* 边框计算在宽度和高度内 */
	}
</style>