<template>
	<view>
		<view class="backimg">
			<image src="../../static/images/背景.jpg" mode="" style="width: 755rpx;height: 450rpx;border-radius: 10rpx;">

			</image>
			<view class="" @click="returnA" style="margin-top: 0rpx;position: absolute;top: 40rpx;left: 10rpx;">
				<image src="/static/images/上一步.png" mode="" style="width: 85rpx;height: 85rpx;margin-left: 0rpx;">
				</image>
			</view>
		</view>
		<view class="userinfo"
			style="background-color:#fff;width: 750rpx;height: 400rpx;position: absolute;top: 380rpx;border-radius: 50rpx;left: 2rpx;">
			<view class="img" style="display: flex;">
				<image :src="avatarUrl"
					style="height: 150rpx;width: 150rpx; border-radius: 100rpx; margin-top: -360rpx; margin-left: 70rpx; position: absolute;top:200rpx">
				</image>
				<text
					style="color: #fff; margin-top: -110rpx; margin-left: 250rpx; font-weight: 700; font-size: 42rpx;">{{nickName}}</text>
				<view class="" style="margin-top: -100rpx; margin-left: 20rpx; " v-if="openidB!=openid">
					<button @click="addfirend" size="mini" v-if="!show"
						style="height: 45rpx;text-align: center; ">关注</button>
					<button @click="addfirend" size="mini" style="height: 45rpx;text-align: center; "
						v-if="show">已关注</button>
				</view>
			</view>
			<view class="inter" style="margin-left: 10rpx; margin-top: 20rpx;">

				<text style="margin-left: 30rpx;"><text
						style="color: #000; font-weight: 700;margin-right: 20rpx;">{{like}}</text>&nbsp; &nbsp;获赞</text>

				<text style="margin-left: 90rpx;"><text
						style="color: #000; font-weight: 700;margin-right: 20rpx;">{{myfriend}}</text>&nbsp;朋友</text>

				<text style="margin-left: 90rpx;"><text
						style="color: #000; font-weight: 700;margin-right: 20rpx;">{{myfollow}}</text>&nbsp;关注</text>

				<text style="margin-left: 90rpx;"><text
						style="color: #000; font-weight: 700;margin-right: 20rpx;">{{myfun}}</text>&nbsp;粉丝</text>
			</view>

			<view class="" v-if="!UserInfo.word" style="margin-left: 35rpx;margin-top: 30rpx;margin-bottom: 20rpx;">
				点击添加介绍，让大家认识你.....
			</view>
			<view class="" v-if="UserInfo.word" style="margin-left: 35rpx;margin-top: 30rpx;margin-bottom: 20rpx;">
				{{UserInfo.word}}
			</view>
			<view class="intrdu" v-if="UserInfo.date"
				style="margin-top: 30rpx; margin-left: 40rpx;background-color: #e9e9e9; width: 200rpx; height: 40rpx;">
				♀&nbsp;{{UserInfo.date}}
			</view>
			<view class="intrdu" v-if="!UserInfo.date"
				style="margin-top: 30rpx; margin-left: 40rpx;background-color: #e9e9e9; width: 140rpx; height: 40rpx;">
				♀&nbsp;出生年月
			</view>
			<view class="biaoqian" style="display: flex">

				<view class="" style="display: flex;">
					<view class="action" v-for="(item,index) in UserInfo.biaoqian" :key="index"
						style="margin-top: 30rpx; margin-left: 20rpx;">
						<view class="cu-tag round bg-orange light" v-if="index===0">{{item}}</view>
						<view class="cu-tag round bg-olive light" v-if="index===1">{{item}}</view>
						<view class="cu-tag round bg-blue light" v-if="index===2">{{item}}</view>
						<view class="cu-tag round bg-orange light" v-if="index===3">{{item}}</view>
						<view class="cu-tag round bg-olive light" v-if="index===4">{{item}}</view>

					</view>
					<view class="cu-tag round bg-olive light" @tap="showModal" data-target="DialogModal1"
						style="margin-top: 30rpx;margin-left: 20rpx;">添加</view>
				</view>
				<view class="intrdu"
					style="margin-top: 30rpx; margin-left: 40rpx;background-color: #e9e9e9; width: 150rpx;height: 40rpx;">
					+&nbsp;添加标签
				</view>
			</view>
			<view class="justify" style="margin-top: 30rpx; display: flex;margin-left: 100rpx">
				<navigator :url="`/pages/modifyinfo/modifyinfo?openid=${openid}`">
					<view class="" v-if="openidB==openid" style=";width: 200rpx; text-align: center;height: 70rpx;">
						编辑资料
					</view>
				</navigator>


				<view class="" v-if="openidB==openid" @click="startchat"
					style="margin-left: 160rpx; width: 200rpx; text-align: center; ">
					开启聊天
				</view>

				<view class="" v-if="openidB!=openid" @click="startchat" style="margin-left: -90rpx
				;">
					<view class=""
						style="width: 150rpx; text-align: center;border: #9d9ea5 1rpx solid;border-radius: 20rpx;height: 50rpx; ">
						开启聊天
					</view>
				</view>


			</view>

		</view>
		<scroll-view scroll-x class="bg-white nav text-center" style="margin-top: 280rpx;">
			<view class="cu-item" :class="index==TabCur?'text-blue cur':''" v-for="(item,index) in Tab" :key="index"
				@tap="tabSelect" :data-id="index" style="margin-top: 30rpx;">
				{{item.classname}}

			</view>
		</scroll-view>
		<view class=" video" v-if="TabCur==0">

			<view class="video-item" v-for="(item1,index1) in vlogList" :key="index1" @touchstart="Touchstart"
				@touchend="Touchend" data-target="ChooseModal">
				<!-- <navigator :url="`/pages/videofull/videofull?id=${item._id}`"> -->
				<view class="" style="margin-top: 20rpx;" @click="NAv" :data-id='item1._id'>
					<image :src="item1.imgList" style="height: 360rpx;"></image>
				</view>
				<!-- </navigator> -->
				<view class="cu-modal bottom-modal" :class="modalName=='ChooseModal'?'show':''" @tap="hideModal">
					<view class="cu-dialog" @tap.stop="">
						<view class="cu-bar bg-white">
							<view class="action text-blue" @tap="hideModal">取消</view>
							<!-- <view class="action text-blue" @tap="hideModal" @click="makesure" >确定</view> -->
						</view>
						<view class="grid col-3 padding-sm">
							<view v-for="(item,index) in checkbox" class="padding-xs" :key="index"
								style="margin-left: 80rpx;">
								<button class="cu-btn blue lg block" :class="item.checked?'bg-blue':'line-blue'"
									@click="makesure" :data-id="item1._id" data-type=3 style="text-align: justify;"
									@tap="ChooseCheckbox" :data-value="item.value"> {{item.name}}
									<view class="cu-tag sm round" :class="item.checked?'bg-white text-blue':'bg-blue'"
										v-if="item.hot">HOT</view>
								</button>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class=" video" v-if="TabCur==2">

			<view class="video-item" v-for="(item,index) in myLikevlogList" :key="index">
				<navigator :url="`/pages/videofull/videofull?id=${item._id}`">
					<view class="">
						<image :src="item.imgList" mode="" class="video"></image>
					</view>
				</navigator>

			</view>
		</view>
		<view class=" video" v-if="TabCur==3">

			<view class="video-item" v-for="(item,index) in mycollectvlogList" :key="index">
				<navigator :url="`/pages/videofull/videofull?id=${item._id}`">
					<view class="">
						<image :src="item.imgList" mode="" class="video"></image>
					</view>
				</navigator>

			</view>
		</view>

	</view>
</template>

<script>
	import getdateTime from '../../common/getdateTime.js'

	export default {
		data() {
			return {
				TabCur: '',
				show: '',
				avatarUrl: '',
				nickName: '',
				openid: '',
				nowTime: [],
				vlogList: [],
				myLikevlogList: [],
				mycollectvlogList: [],
				openidB: '',
				UserInfo: [],

				like: '',
				myfollow: '',
				myfun: '',
				myfriend: '',
				Tab: [{
						classname: "作品"
					},

					{
						classname: "喜欢"
					},
					{
						classname: "收藏"
					}
				],
				checkbox: [{
					value: 0,
					name: '删除视频',
					checked: false,
					hot: false,
				}],
				modalName: null,
				islongPress: false,
			};


		},
		onLoad(e) {
			this.avatarUrl = e.avatarUrl
			this.nickName = e.nickName
			this.openid = e.openid
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			this.getmydetail()
			this.judgeflow()
			this.getvlog()
			this.getmyloke()
			this.getmycollect()
			this.getStorageopenid()
			this.getinfodetail()

		},
		methods: {
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			getStorageopenid() {
				const value = uni.getStorageSync('openid');

				this.openidB = value



			},
			hideModal(e) {
				this.modalName = null
				this.isLongPress = false;
				console.log(e);

			},
			getvlog() {
				let status = 1;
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
			getmyloke() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmylikeVlog?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data);
						this.myLikevlogList = res.data
					},
					fail: (err) => {
						console.log(err);
					}
				})
			},
			getmycollect() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmycollectVlog?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data);
						this.mycollectvlogList = res.data
					},
					fail: (err) => {
						console.log(err);
					}
				})
			},
			//关注
			addfirend() {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr.split(',')[0];
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/userfllow',
					data: {
						useropenidB: this.openidB,
						useropenidA: this.openid,
						time: this.nowTime,

					},
					success: (res) => {
						this.getmydetail()
						this.judgeflow()
						console.log(res);
						uni.showToast({
							icon: 'none',
							title: res.data
						})
					}
				})

			},
			judgeflow() {

				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/judgeflow',
					data: {
						useropenidB: this.openidB,
						useropenidA: this.openid,


					},
					success: (res) => {

						console.log("judge", res.data);

						if (res.data == "关注") {
							this.show = 1
						} else {
							this.show = 0
						}


					}
				})

			},

			getinfodetail() {
				console.log('hhhhhhh');
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getSingleUser?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data);
						this.UserInfo = res.data.data[0]
						this.avatarUrl = res.data.data[0].avatarUrl
						this.nickName = res.data.data[0].nickName
					}
				})
			},
			startchat() {
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/createrecorewithfriend',
					data: {
						openidA: this.openid,
						openidB: this.openidB
					},
					success: (res) => {
						uni.navigateTo({
							url: '/pages/chat/chat?nickName=' + this.nickName + '&&openid=' +
								this
								.openid + '&&avatarUrl=' + this.avatarUrl
						})
					}
				})
			},
			getmydetail() {

				uni.request({

					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getwholikemyVlog?openid=' +
						this.openid,

					success: (res) => {
						console.log(res);
						this.like = res.data.like
						this.myfollow = res.data.myfollow
						this.myfun = res.data.myfun
						this.myfriend = res.data.myfriend
					}
				})
			},
			returnA() {
				var pages = getCurrentPages(); // 当前页
				var prevPage = pages[pages.length - 2]; //上个页面
				uni.navigateBack({
					delta: 1,
					success() {
						// 使用 $vm 监听调用 上一页面的 list() 方法
						prevPage.$vm.getinfodetail();
					}
				})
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
			longpress(modalName) {
				console.log('长按事件');
				this.modalName = modalName;
				this.isLongPress = true; // 标记为长按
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
			makesure(e) {
				uni.showLoading({
					title: '正在删除'
				})
				this.getStorageopenid()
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
							uni.hideLoading()
						} else if (type == 2) {
							that.getData()
							console.log("hhhh");
						} else if (type == 4) {
							that.getmyactivity()
						}


					}


				})




			},
			NAv(e) {
				var _id = e.currentTarget.dataset.id
				this.id = e.currentTarget.dataset.id
				if (!this.isLongPress) { // 只有当不是长按时才执行点击事件
					uni.navigateTo({
						url: '/pages/videofull/videofull?id=' + _id
					});
				}
			},

		}
	}
</script>

<style lang="scss">
	.userinfo {
		position: absolute;
		top: -30rpx;

	}

	.cu-item {
		color: #000;
		font-size: 30rpx;
	}

	.text-blue {
		color: lightsteelblue;
		/* 绿色字体颜色 */
		font-size: 32rpx;
		margin-left: 20rpx;

	}

	.video {
		display: flex;
		flex-wrap: wrap;
		height: 390rpx;

	}

	.video-item {

		width: calc(31.33% - 0px);
		/* 一列三个，设置间距为10px */
		margin-left: 12rpx;
		margin-bottom: -16 rpx;
		height: 370rpx;

	}

	.video video {
		margin-left: 10rpx;
		width: 100%;

	}
</style>