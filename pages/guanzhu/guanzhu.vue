<template>
	<view>
		<scroll-view scroll-x class="bg-white nav text-center">
			<view class="cu-item" :class="index==TabCur?'text-blue cur':''" v-for="(item,index) in Tab" :key="index"
				@tap="tabSelect" :data-id="index" style="margin-top: 30rpx;">
				{{item.classname}}

			</view>
		</scroll-view>
		<view class="padding" v-if="TabCur==1">
			<view class="avatar-container" v-for="(item,index) in myguanzhu" :key="index">
				<navigator
					:url="`/pages/userdetail/userdetail?openid=${item.openid}&&nickName=${item.nickName}&&avatarUrl=${item.avatarUrl}`">
					>
					<view class="cu-avatar round lg margin-left"
						:style="[{ backgroundImage:'url(' + item.avatarUrl + ')' }]">
						<!-- <view class="cu-tag badge" :class="index%2==0?'cuIcon-female bg-pink':'cuIcon-male bg-blue'">
					</view> -->
						<view class="username">
							{{item.nickName}}
						</view>
					</view>
				</navigator>
			</view>
		</view>
		<view class="myattention" v-if="TabCur==1" v-for="(mylikeitem,mylikeindex) in mylike" :key="mylikeindex">
			<view class="title">
				我的关注
			</view>
			<view class="myattention" v-if="TabCur==1" v-for="(item,index) in article" :key="item._id">
				<!-- 判读是不是我的文章 -->
				<view class="cu-list menu-avatar" v-if="item.openid===openid">
					<view class="" v-for="(item2,index1) in alluserinfo" :key="index1">
						<!-- 我的信息 -->
						<view class="" v-if="item2.openid===openid&&item.status===1">
							<view style="display: flex;">
								<image :src="item2.avatarUrl" mode="" class="cu-avatar round "
									style="margin-top: 70rpx;width: 110rpx;height: 110rpx; margin-left: 23rpx;"></image>
								<view class="content flex-sub" style="margin-top: 100rpx;margin-left: 30rpx;">
									<view>{{item2.nickName}}</view>
									<view class="" style="color: gainsboro;">
										{{item.time}}
									</view>
								</view>
							</view>




							<view class="text-content" style="margin-left: 30rpx;margin-top: 25rpx;">
								{{item.content}}
							</view>

							<view class="flex flex-wrap   mt1" v-for="(item3,index2) in item.imgList" :key="index2">
								<!-- 图片预览 -->
								<view class="" v-for="(itemImg,imgimIndex) in item3.imgList" :key="imgimIndex"
									@click="previewImg(index2,imgimIndex,item.imgList)">
									<image :src="itemImg" mode="aspectFill"
										:class="item3.imgList.length === 1 ? 'big-img' : item3.imgList.length >= 3 ? 'small-img' : 'mid-img'"
										:style="{ width: screenWidthHeight(item3.imgList) + 'px', }"></image>
								</view>

							</view>
							<view class="" style="display: flex; border-bottom: 1rpx solid gainsboro; ">
								<view class="comment " style="margin-left: 30rpx;margin-top: 40rpx;text-sm">
									<view class=""
										style="margin-left: 30ppx; width: 300rpx;border-radius: 30rpx; border: 1rpx solid gainsboro;height: 50rpx;">
										<input type="text" placeholder="发表评论" style="margin-left: 6rpx;"
											confirm-type="send" @confirm="delivercomment"
											:data-authoropenid="item.openid" :data-articleid="item._id"
											:value="value" />
									</view>
								</view>
								<view class="text-gray text-sm text-right padding" style="margin-left: 150rpx;">

									<text class="cuIcon-appreciatefill margin-lr-xs" style="font-size: 50rpx;"
										:data-authoropenid="item.openid" :data-articleid="item._id"
										@click="givelike"></text> {{item.like}}
									<text class="cuIcon-messagefill margin-lr-xs"
										style="font-size: 50rpx;margin-left: 30rpx;"></text> {{item.comment}}

								</view>
							</view>

							<view class="" style="margin-top: 16rpx;">
								<view class="" v-for="(item4,index4) in comment" :key="index4">
									<!-- 判断内篇动态 -->
									<view class="" v-if="item._id===item4.id">
										<view class="name" v-if="item4.openid===item2.openid"
											style="margin-left: 24rpx; color: #2f597d;">
											{{item2.nickName}}:&nbsp;{{item4.comment}}
										</view>
									</view>
								</view>
							</view>

						</view>
					</view>
				</view>
			</view>
		</view>



		<view v-if="TabCur==0">
			<view class="img">
				<image src="../../static/images/背景.jpg" mode=""
					style="height: 400rpx;width: 740rpx; border-radius: 10rpx; margin-left: 5rpx;"></image>
			</view>

			<view class="myattention" v-if="TabCur==0" v-for="(item,index) in article" :key="index">
				<!-- 判读是不是我的文章 -->
				<view class="cu-list menu-avatar" v-if="item.openid===openid">
					<view class="" v-for="(item2,index1) in alluserinfo" :key="index1">
						<!-- 我的信息 -->
						<view class="" v-if="item2.openid===openid&&item.status===1">
							<view style="display: flex;">
								<image :src="item2.avatarUrl" mode="" class="cu-avatar round "
									style="margin-top: 70rpx;width: 110rpx;height: 110rpx; margin-left: 23rpx;"></image>
								<view class="content flex-sub" style="margin-top: 100rpx;margin-left: 30rpx;">
									<view>{{item2.nickName}}</view>
									<view class="" style="color: gainsboro;">
										{{item.time}}
									</view>
								</view>
								<view class="" style="display: flex;margin-left: 5rpx;height: 60rpx;" v-if="!user[0]">
									<button size="mini" @click="edit" :data-id="item._id" data-type=2
										style="margin-top: 10rpx;">编辑</button>
									<button size="mini" @click="delect" :data-id="item._id" data-type=2
										style=" margin-top: 10rpx;margin-left: 5rpx;">删除</button>
								</view>
							</view>




							<view class="text-content" style="margin-left: 30rpx;margin-top: 25rpx;">
								{{item.content}}
							</view>

							<view class="flex flex-wrap   mt1" v-for="(item3,index2) in item.imgList" :key="index2">
								<!-- 图片预览 -->
								<view class="" v-for="(itemImg,imgimIndex) in item3.imgList" :key="imgimIndex"
									@click="previewImg(index2,imgimIndex,item.imgList)">
									<image :src="itemImg" mode="aspectFill"
										:class="item3.imgList.length === 1 ? 'big-img' : item3.imgList.length >= 3 ? 'small-img' : 'mid-img'"
										:style="{ width: screenWidthHeight(item3.imgList) + 'px', }"></image>
								</view>

							</view>
							<view class="" style="display: flex; border-bottom: 1rpx solid gainsboro; ">
								<view class="comment " style="margin-left: 30rpx;margin-top: 40rpx;text-sm">
									<view class=""
										style="margin-left: 30ppx; width: 300rpx;border-radius: 30rpx; border: 1rpx solid gainsboro;height: 50rpx;">
										<input type="text" placeholder="发表评论" style="margin-left: 6rpx;"
											confirm-type="send" @confirm="delivercomment"
											:data-authoropenid="item.openid" :data-articleid="item._id"
											:value="value" />
									</view>
								</view>
								<view class="text-gray text-sm text-right padding" style="margin-left: 150rpx;">

									<text
										:class="[ 'margin-lr-xs', item.islike? 'cuIcon-appreciatefill' : 'cuIcon-appreciate'  ]"
										style="font-size: 50rpx;" :data-authoropenid="item.openid"
										:data-articleid="item._id" @click="givelike(item)"></text>
									{{item.like}}
									<text class="cuIcon-messagefill margin-lr-xs"
										style="font-size: 50rpx;margin-left: 30rpx;"></text> {{item.comment}}

								</view>
							</view>

							<view class="" style="margin-top: 16rpx;">
								<view class="" v-for="(item4,index4) in comment" :key="index4">
									<!-- 判断内篇动态 -->
									<view class="" v-if="item._id===item4.id">
										<view class="name" v-if="item4.openid===item2.openid"
											style="margin-left: 24rpx; color: #2f597d;">
											{{item2.nickName}}:&nbsp;{{item4.comment}}
										</view>
									</view>
								</view>
							</view>

						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 3 -->

		<view v-if="TabCur==2">

			<!-- 	<swiper class="card-swiper" :class="dotStyle?'square-dot':'round-dot'" :indicator-dots="true"
				:circular="true" :autoplay="true" interval="5000" duration="500" @change="cardSwiper"
				indicator-color="#8799a3" indicator-active-color="#0081ff">
				<swiper-item v-for="(item,index) in swiperList" :key="index" :class="cardCur==index?'cur':''">
					<view class="swiper-item">
						<image :src="item.url" mode="aspectFill" v-if="item.type=='image'"></image>
						<video :src="item.url" autoplay loop muted :show-play-btn="false" :controls="false"
							objectFit="cover" v-if="item.type=='video'"></video>
					</view>
				</swiper-item>
			</swiper> -->
			<view class="title" style="margin-left: 30rpx; ">
				新用户
			</view>
			<view class="padding" v-if="TabCur==2" style="margin-top: -150rpx; height: 280rpx;">
				<view class="avatar-container" v-for="(item,index) in newuser" :key="index">
					<navigator
						:url="`/pages/userdetail/userdetail?openid=${item.openid}&&nickName=${item.nickName}&&avatarUrl=${item.avatarUrl}`">
						<view class="cu-avatar round lg margin-left"
							:style="[{ backgroundImage:'url(' + newuser[index].avatarUrl + ')' }]"
							v-if="item.openid!=openid">

						</view>
					</navigator>
				</view>
			</view>
			<view class="myattention" v-if="TabCur==2" v-for="(item,index) in article" :key="index">
				<!-- 判读是不是我的文章 -->
				<view class="cu-list menu-avatar">
					<view class="" v-for="(item2,index1) in alluserinfo" :key="index1">
						<!-- 我的信息 -->
						<view class="" v-if="item2.openid===item.openid&&item.status===1">
							<view style="display: flex;">
								<navigator
									:url="`/pages/userdetail/userdetail?openid=${item.openid}&&nickName=${item.nickName}&&avatarUrl=${item.avatarUrl}`">
									<image :src="item2.avatarUrl" mode="" class="cu-avatar round "
										style="margin-top: 70rpx;width: 110rpx;height: 110rpx; margin-left: 23rpx;">
									</image>
								</navigator>
								<view class="content flex-sub" style="margin-top: 100rpx;margin-left: 30rpx;">
									<view>{{item2.nickName}}</view>
									<view class="" style="color: gainsboro;">
										{{item.time}}
									</view>
								</view>
							</view>




							<view class="text-content" style="margin-left: 30rpx;margin-top: 25rpx;">
								{{item.content}}
							</view>

							<view class="flex flex-wrap   mt1" v-for="(item3,index2) in item.imgList" :key="index2">
								<!-- 图片预览 -->
								<view class="" v-for="(itemImg,imgimIndex) in item3.imgList" :key="imgimIndex"
									@click="previewImg(index2,imgimIndex,item.imgList)">
									<image :src="itemImg" mode="aspectFill"
										:class="item3.imgList.length === 1 ? 'big-img' : item3.imgList.length >= 3 ? 'small-img' : 'mid-img'"
										:style="{ width: screenWidthHeight(item3.imgList) + 'px', }"></image>
								</view>

							</view>
							<view class="" style="display: flex; border-bottom: 1rpx solid gainsboro; ">
								<view class="comment " style="margin-left: 30rpx;margin-top: 40rpx;text-sm">
									<view class=""
										style="margin-left: 30ppx; width: 300rpx;border-radius: 30rpx; border: 1rpx solid gainsboro;height: 50rpx;">
										<input type="text" placeholder="发表评论" style="margin-left: 6rpx;"
											confirm-type="send" @confirm="delivercomment"
											:data-authoropenid="item.openid" :data-articleid="item._id"
											:value="value" />
									</view>
								</view>
								<view class="text-gray text-sm text-right padding" style="margin-left: 150rpx;">

									<text
										:class="[ 'margin-lr-xs',item.islike? 'cuIcon-appreciatefill' : 'cuIcon-appreciate'  ]"
										style="font-size: 50rpx;" :data-authoropenid="item.openid"
										:data-articleid="item._id" @click="givelike"></text>
									{{item.like}}
									<text class="cuIcon-messagefill margin-lr-xs"
										style="font-size: 50rpx;margin-left: 30rpx;"></text> {{item.comment}}

								</view>
							</view>

							<view class="" style="margin-top: 16rpx;">
								<view class="" v-for="(item4,index4) in comment" :key="index4">
									<!-- 判断内篇动态 -->


									<view class="" v-if="item._id===item4.id" v-for="(itemitem,index) in alluserinfo"
										:key="index">

										<view class="name" v-if="item4.openid===itemitem.openid"
											style="margin-left: 24rpx; color: #2f597d;">

											{{itemitem.nickName}}:&nbsp;{{item4.comment}}
										</view>
									</view>
								</view>
							</view>

						</view>
					</view>
				</view>
			</view>

		</view>




		<uni-fab ref="fab" :pattern="pattern" :horizontal="horizontal" :vertical="vertical" :direction="direction"
			@fabClick="fabClick" />
		<!-- <image src="../../static/images/添加活动.png" mode="" style="height: 70rpx; width: 70rpx;margin-left:470rpx;" ></image> -->

	</view>
</template>

<script>
	import request from '../../common/request.js';
	import getdateTime from '../../common/getdateTime.js'

	export default {

		data() {
			return {
				nowTime: '',
				mylike: [], //我的点赞信息
				TabCur: 0,
				scrollLeft: 0,
				article: [],
				alluserinfo: [],
				openid: '',
				comment: [],
				myguanzhu: [],
				value: '',
				newuser: [], //新用户
				Tab: [{
						classname: "我的"
					},

					{
						classname: "关注"
					},
					{
						classname: "广场"
					}
				],

				x: 320, //x坐标
				y: 560,

				screenWidth: 0,
				oneheight: 0,
				// 视图高度
				screenHeight: 0,

				swiperList: [{
					id: 0,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big84000.jpg'
				}, {
					id: 1,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big37006.jpg',
				}, {
					id: 2,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big39000.jpg'
				}, {
					id: 3,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big10001.jpg'
				}, {
					id: 4,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big25011.jpg'
				}, {
					id: 5,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big21016.jpg'
				}, {
					id: 6,
					type: 'image',
					url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big99008.jpg'
				}],
				title: 'uni-fab',
				directionStr: '垂直',
				horizontal: 'right',
				vertical: 'bottom',
				direction: 'horizontal',
				pattern: {
					color: '#7A7E83',
					backgroundColor: '#fff',
					selectedColor: '#a1ccff',
					buttonColor: '#a1ccff',
					iconColor: '#fff'
				},
				is_color_type: false,
				newarticle: []


			}

		},
		mounted() {
			this.screenWidth = uni.getSystemInfoSync().screenWidth;
			this.screenHeight = uni.getSystemInfoSync().screenHeight;
		},
		onLoad() {
			this.getData()
			this.getalluserinfo()

			this.getStorage()
			this.getallcomment()
			this.getnewuser()
			this.getmyguanzhu()
			this.getMylike()
		},
		onShow() {
			this.getData()
		},
		methods: {
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			fabClick() {
				uni.navigateTo({
					url: '/pages/deliverytext/deliverytext'
				})
			},
			//获取我的openid
			getStorage() {
				const value = uni.getStorageSync('openid');
				console.log(value);
				this.openid = value

			}, //删除
			delect(e) {
				console.log(e);
				let _id = e.currentTarget.dataset.id
				let type = e.currentTarget.dataset.type
				var that = this
				console.log(_id, type);
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/delectmany?_id=' +
						_id + '&&type=' + type,
					success: (res) => {
						console.log(res);
						if (type == 1) {
							that.getArtcles()

						} else if (type == 3) {
							that.getvlog()
						} else if (type == 2) {
							that.getData()
							console.log("hhhh");
						} else if (type == 4) {
							that.getmyactivity()
						}

					}


				})

			},
			edit(e) {
				let _id = e.currentTarget.dataset.id
				let type = e.currentTarget.dataset.type

				if (type == 1) {
					uni.navigateTo({
						url: '/pages/deliverGuide/deliverGuide?_id=' + _id
					})
				} else if (type == 2) {
					uni.navigateTo({
						url: '/pages/deliverytext/deliverytext?_id=' + _id
					})
				} else if (type == 3) {
					uni.navigateTo({
						url: '/pages/ShareVlog/ShareVlog?_id=' + _id
					})
				} else if (type == 4) {
					uni.navigateTo({
						url: '/pages/addactivity/addactivity?_id=' + _id + '&&type=2'
					})
				}

			},
			//获取我和所有的动态
			getData() {
				// 定义请求参数
				console.log("开始请求");
				const options = {
					url: '/getdongtai', // 请求的URL
					method: 'GET', // 请求方法，假设为GET
					data: { // 请求所需的数据
						// 根据需要添加查询参数
					},
					success: (response) => {
						// 请求成功处理
						console.log('请求成功，返回数据：', response);
						this.article = response.data
						this.newarticle = response.data
					},
					fail: (error) => {
						// 请求失败处理
						console.error('请求失败：', error);
					}
				};

				// 调用 request 函数发送请求
				request(options);
			},
			getalluserinfo() {
				var that = this
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallDongtaiUers',
					success: (res) => {
						that.alluserinfo = res.data.data.users
						console.log(res);
					}

				})
			},
			cardSwiper(e) {
				this.cardCur = e.detail.current
			},
			// 获取我的点赞信息
			getMylike() {
				// 点赞时

				let that = this
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/judgeDongtaiLike',
					data: {
						openid: this.openid
					},
					success: (res) => {
						// console.log(res);
						that.mylike = res.data

						that.newarticle.forEach(newarticle => {
							// 假设初始状态为未点赞
							newarticle.islike = false;

							// 检查是否存在于 res.data 中的点赞记录
							const likeExists = that.mylike.some(like => like.id === newarticle._id);
							if (likeExists) {
								newarticle.islike = true;
							}
						});
					},


				})

				this.article = this.newarticle
			},


			// 遍历 this.article 并设置 islike 属性

			getnewuser() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getuser?openid=' +
						this.openid,
					success: (res) => {
						this.newuser = res.data.data
					}
				})
			},
			//发表评论
			delivercomment(e) {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr.split(',')[0];
				var that = this
				console.log(e);
				var authoropenid = e.target.dataset.authoropenid;
				var articleid = e.target.dataset.articleid;
				var comment = e.detail.value
				that.value = e.detail.value
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getcommentofDOngtai',
					data: {
						openid: that.openid,
						authoropenid: authoropenid,
						articleid: articleid,
						comment: comment,
						time: this.nowTime
					},
					success: (res) => {
						console.log(res);
						that.comment = res.data.data.comment.data
						that.value = '',
							that.article = res.data.data.article.data
					}
				})
			},
			//请求评论
			getallcomment() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getdongtaicommen2',
					success: (res) => {
						this.comment = res.data.data
					}
				})
			},
			//点赞
			givelike(article) {
				// if (article.islike) {
				// 	this.article.islike = !article.islike
				// } else {
				// 	this.article.islike = !article.islike
				// }

				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr.split(',')[0];

				var authoropenid = article.openid;
				var articleid = article._id;


				uni.request({
					method: "POST",
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getdongtailike',
					data: {
						openid: this.openid,
						authoropenid: authoropenid,
						articleid: articleid,
						comment: "给你点了赞",
						time: this.nowTime

					},
					success: (res) => {
						console.log('点赞', res);
						this.article = res.data.data.article.data
						this.newarticle = res.data.data.article.data
						this.getMylike()

					}
				})
			},


			// 自动计算宽高
			screenWidthHeight(arr) {
				if (arr.length === 1) {
					this.oneheight = this.screenWidth / 1 - 90;
					return this.screenWidth / 1 - 10;


				} else if (arr.length === 2) {
					this.oneheight = this.screenWidth / 2 - 30 * 1.3
					return this.screenWidth / 2 - 4
				} else {

					this.oneheight = this.screenWidth / 3.5 - 2 * 0.5
					return this.screenWidth / 3 - 2;
				}
			},
			//预览图片方法
			previewImg(itemIndex, imgIndex, imgList) {
				const urls = imgList[itemIndex].imgList; // 获取当前帖子的所有图片链接数组
				const current = urls[imgIndex]; // 获取当前点击的图片链接
				uni.previewImage({
					current: current,
					urls: urls
				});
			},
			getmyguanzhu() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmyguanz?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.myguanzhu = res.data
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	.cu-item {
		color: #000;
		font-size: 30rpx;
	}

	.text-blue {
		color: #4d8fb5;
		/* 绿色字体颜色 */
		font-size: 32rpx;
		margin-left: 20rpx;

	}

	.title {
		font-size: 36rpx;
		margin-top: 20rpx;
		margin-left: 20rpx;

	}

	.padding {
		margin-left: 10rpx;
		border-bottom: solid #E0E0E0 1rpx;
	}

	.avatar-container {
		height: 130rpx;
		width: 100%;
		/* 设置容器宽度为100% */
		overflow-x: auto;
		/* 设置水平溢出时显示滚动条 */
		white-space: nowrap;
		/* 防止换行 */
	}

	.margin-left {
		margin-left: 15rpx;

	}

	//
	//标题
	.text-content {
		margin-bottom: 20rpx;
	}

	// 昵称
	.username {
		height: 90rpx;
		color: grey;
		font-size: 28rpx;
		margin-top: 180rpx;
	}

	// 分享游记
	.sharetext {
		width: 680;
		border-bottom: #E0E0E0 solid 1rpx;
	}

	// 图片自适应大小
	.big-img {
		height: 420rpx;
		margin-left: 10rpx;
		margin-top: 20rpx;
		margin-bottom: 5rpx;
		border-radius: 20rpx;
		border: 1rpx solid #f1f1f1;

		&:last-child {
			margin-right: 0;
		}
	}

	.mid-img {
		margin-left: 6rpx;
		margin-bottom: 5px;
		border-radius: 8px;
		height: 350rpx;
		border: 1px solid #f1f1f1;

		&:last-child {
			margin-right: 0;
		}
	}

	.small-img {



		margin-left: 3.5rpx;
		height: 250rpx;
		margin-top: -15rpx;
		margin-bottom: 5px;
		border-radius: 8px;
		border: 1px solid #f1f1f1;

		&:last-child {
			margin-right: 0;
		}
	}


	page {
		background: #fff;
	}
</style>