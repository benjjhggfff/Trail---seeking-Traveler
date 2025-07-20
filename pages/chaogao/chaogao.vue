<template>
	<view>
		<scroll-view scroll-x class=" nav">
			<view class="flex text-center">
				<view class="cu-item flex-sub" :class="index==TabCur?'text-blue cur':''" v-for="(item,index) in Tab"
					:key="index" @tap="tabSelect" :data-id="index">
					{{item.name}}
				</view>
			</view>
		</scroll-view>

		<!-- 游记 -->
		<view class="" v-if="TabCur===0">
			<view v-for="(item,index) in requiredData" :key="index">
				<view class="" style="background-color: #fff;">
					<view class="" style="margin-top: 20rpx;">
						<image :src="item.avatar[0]" mode="" style="width: 95%;height: 550rpx;margin-left: 2.5%;">
						</image>
					</view>

				</view>
				<view class="" style="display: flex;margin-left: 500rpx;">
					<button size="mini" @click="edit" :data-id="item._id" data-type=1
						style="margin-top: 20rpx;">编辑</button>
					<button size="mini" @click="delect" :data-id="item._id" data-type=1
						style=" margin-top: 20rpx;">删除</button>
				</view>
			</view>

		</view>
		<!-- 景点 -->

		<view v-if="TabCur===1">

			<view class="myattention" v-for="(item,index) in article" :key="index">
				<!-- 判读是不是我的文章 -->
				<view class="cu-list menu-avatar">

					<!-- 我的信息 -->

					<view style="display: flex;">
						<image :src="UserInfo.avatarUrl" mode="" class="cu-avatar round "
							style="margin-top: 70rpx;width: 110rpx;height: 110rpx; margin-left: 23rpx;"></image>
						<view class="content flex-sub" style="margin-top: 100rpx;margin-left: 30rpx;">
							<view>{{UserInfo.nickName}}</view>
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
					<view class="" style="display: flex;margin-left: 500rpx;">
						<button size="mini" @click="edit" :data-id="item._id" data-type=2
							style="margin-top: 20rpx;">编辑</button>
						<button size="mini" @click="delect" :data-id="item._id" data-type=2
							style=" margin-top: 20rpx;">删除</button>
					</view>






				</view>

			</view>


		</view>
		<!-- 视频 -->
		<view class=" video" v-if="TabCur===2">

			<view class="video-item" v-for="(item,index) in vlogList" :key="index">

				<view class="">
					<image :src="item.imgList" class="video"></image>
				</view>

				<view class="" style="display: flex;margin-left: 10rpx;">
					<button size="mini" @click="edit" :data-id="item._id" data-type=3
						style="margin-top: 20rpx;font-size: 23rpx;">编辑</button>
					<button size="mini" :data-id="item._id" data-type=3 @click="delect"
						style=" margin-top: 20rpx;font-size: 23rpx;">删除</button>
				</view>
			</view>
		</view>



		<!-- 活动 -->
		<view class="" v-if="TabCur===3">
			<view class="" v-for="(item,index) in acivity" :key="index" style="margin-top: 40rpx;">
				<view class="" style="height: 300rpx;">
					<navigator :url=" `/pages/joinactivity/joinactivity?id=${item._id}&&authorOpenid=${item.openid}`">
						<image :src="item.imgList[0]" mode=""
							style="width: 730rpx; height: 300rpx; margin-left: 10rpx; border-radius: 10rpx; margin-top: -20rpx;">
						</image>
						<cover-view class="title"
							style="color: #fff;font-size: 56rpx;position: relative; top: -190rpx;left: 280rpx;">
							{{item.tripcity}}
						</cover-view>
					</navigator>
					<view class="" style="display: flex;margin-left: 10rpx;">
						<button size="mini" @click="edit" :data-id="item._id" data-type=4
							style="margin-top: 20rpx;font-size: 23rpx;">编辑</button>
						<button size="mini" :data-id="item._id" data-type=4 @click="delect"
							style=" margin-top: 20rpx;font-size: 23rpx;">删除</button>
					</view>
				</view>

			</view>

		</view>


	</view>
</template>

<script>
	import pubu from '@/components/TPlus-waterfall/TPlus-waterfall.vue';
	import request from '../../common/request.js';


	export default {
		components: {

			pubu
		},
		data() {
			return {
				openid: '',
				list: [],
				imgArr: [],
				requiredData: [],
				acivity: [],
				TabCur: 0,
				article: [],
				scrollLeft: 0,
				Tab: [{
						name: "游记"
					},
					{
						name: "动态"
					},
					{
						name: "视频"
					},


				],
				UserInfo: [],
				screenWidth: 0,
				oneheight: 0,
				// 视图高度
				screenHeight: 0,
				vlogList: []


			};
		},
		mounted() {
			this.screenWidth = uni.getSystemInfoSync().screenWidth;
			this.screenHeight = uni.getSystemInfoSync().screenHeight;
		},
		onLoad(e) {
			this.openid = e.openid
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			this.getmyactivity();
			this.getArtcles()
			this.getinfodetail()
			this.getvlog()
			this.getData(),
				setTimeout(() => {
					this.list = this.requiredData;

				}, 500)

		},
		methods: {
			// getArtcles() {
			// 	uni.request({
			// 		url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/get/get",
			// 		success: (res) => {
			// 			console.log(res);
			// 			this.Artcles = res.data.data
			// 		}
			// 	})
			// },
			getmyactivity() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmyCollectAcivity?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.acivity = res.data
					}
				})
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
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			getArtcles() {
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmyallarticle?openid=" +
						this.openid + '&&status=0',
					success: (res) => {
						console.log(res);
						this.requiredData = res.data.data
					}
				})
			},
			getData() {
				this.article = []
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
						let i = 0;
						for (i; i < response.data.length; i++) {
							if (response.data[i].openid === this.openid && response.data[i].status === 0)
								this.article.push(response.data[i])
						}

					},
					fail: (error) => {
						// 请求失败处理
						console.error('请求失败：', error);
					}
				};

				// 调用 request 函数发送请求
				request(options);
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
			getvlog() {
				let status = 0;
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getUserAllVlog?openid=' +
						this.openid + '&&status=' + status,
					success: (res) => {
						console.log(res.data.data);
						this.vlogList = res.data.data
					},
					fail: (err) => {
						console.log(err);
					}
				})
			},

			//删除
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
			// 编辑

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

			}
		}
	}
</script>

<style lang="scss">
	.video {
		display: flex;
		flex-wrap: wrap;
		height: 390rpx;

	}

	.video-item {

		width: calc(32.33% - 0px);
		/* 一列三个，设置间距为10px */
		margin-left: 5rpx;
		margin-bottom: -16 rpx;
		height: 370rpx;

	}
</style>