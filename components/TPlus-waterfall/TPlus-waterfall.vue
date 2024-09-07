<template>
	<view>
		<!-- 显示区域 -->
		<view class="img_item" v-for="(item, index) in column1" :key="index">
			<navigator :url="`/pages/articledetail/articledetail?id=${item._id}` ">
				<image :src="item.avatar[0]" :style="{ width: '100%', height: `${item.height}px` }">
					<view class="title">
						{{item.title}}
					</view>
					<view class="userphoto" v-for="(item2,index2) in user" :key="index2">
						<view class="" v-if="item2.openid===item.openid">
							<image :src="item2.avatarUrl" mode=""></image>
							<text class="username">{{item2.nickName}}</text>
						</view>


					</view>
				</image>
			</navigator>
			<view class="" style="display: flex;margin-left: 10rpx;" v-if="!user[0]">
				<button size="mini" @click="edit" :data-id="item._id" data-type=1 style="margin-top: 10rpx;">编辑</button>
				<button size="mini" @click="delect" :data-id="item._id" data-type=1
					style=" margin-top: 10rpx;">删除</button>
			</view>
		</view>
		<view class="img_item" v-for="(item, index) in column2" :key="index">
			<navigator :url="`/pages/articledetail/articledetail?id=${item._id}` ">
				<image :src="item.avatar[0]" :style="{ width: '100%', height: `${item.height}px` }">
					<view class="title">
						{{item.title}}
					</view>
					<view class="userphoto" v-for="(item2,index2) in user" :key="index2">
						<view class="" v-if="item2.openid===item.openid">
							<image :src="item2.avatarUrl" mode=""></image>
							<text class="username">{{item2.nickName}}</text>
						</view>


					</view>
				</image>
			</navigator>
			<view class="" style="display: flex;margin-left: 10rpx;" v-if="!user[0]">
				<button size="mini" @click="edit" :data-id="item._id" data-type=1 style="margin-top: 10rpx;">编辑</button>
				<button size="mini" @click="delect" :data-id="item._id" data-type=1
					style=" margin-top: 10rpx;">删除</button>
			</view>
		</view>
		<!-- 隐藏区域   因为需要获取每个图片的 宽高    所以需要利用隐藏区域    通过 bindload 事件  获取每一个图片的宽高   -->
		<view style="display:none">
			<image v-for="(item, index) in imgArr" :key="index" :data-idx="item" :src="item.avatar[0]"
				@load="e => imageLoad(e, item)"></image>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imgWidth: 0, // 	图片的宽        （ 屏幕宽  *  0.48 ）
				loadingCount: 0, //	需要再次加载图片的数量
				imgArr: [], //  	需要再次加载的图片数组
				column1: [], //  	第1列图片数组
				column2: [], //  	第2列图片数组
				column1Height: 0, //记录第1列图片数组高度总和
				column2Height: 0, //记录第2列图片数组高度总和
				openid: '',
				list2: []

			};
		},
		props: {
			list: {
				type: Array,
				default () {
					return [];
				}
			},
			user: {
				type: Array,
				default () {
					return [];
				}
			}
		},
		watch: {
			// 监听
			list: {
				handler(val) {

					this.imgArr = val
					console.log("imgarr", this.imgArr);
					this.loadingCount = val.length
				},
				// 代表在wacth里声明了list这个方法之后立即先去执行handler方法
				immediate: true
				//设置deep: true 则可以监听到 list.name的变化 不设置是监听不到内部变化
				// deep: true,
			}

		},
		mounted() {
			uni.getSystemInfo({
				success: res => {
					// console.log('获取手机宽高', res);
					this.imgWidth = res.windowWidth * 0.48; // 定义所有图片的宽 ( 屏幕宽  *  0.48 ）
				}
			});
		},




		methods: {
			/**
			 * 当图片载入完毕时触发   每加载一个隐藏区的图片都会触发一次
			 *
			 * 因为需要获取每个图片的 宽高    所以需要利用隐藏区域    通过 imageLoad(e) 事件中的 e 获取每一个图片的宽高
			 */
			imageLoad(e, item) {

				console.log('hhhhhhhhhhh', item);
				let oImgW = e.detail.width; //图片原始宽度
				let oImgH = e.detail.height; //图片原始高度

				let scale = this.imgWidth / oImgW; //比例计算  （ 当前图片缩放的比例   =  定义的图片宽度 / 图片原始宽度       ）
				let imgHeight = oImgH * scale; //自适应高度（ 当前图片的自适应高度  =   图片原始高度 * 当前图片缩放的比例  ）
				item.height = imgHeight; //图片的自适应高度赋予 图片对象

				if (this.column1Height <= this.column2Height) {
					//判断 列表1 的高度 如果 小于等于 列表2 就将当前的图片对象添加到列表1数组中
					this.column1Height += imgHeight; //每次将当前图片高度加上之前的 高度
					this.column1.push(item); //更新第1列图片数组
				} else {
					this.column2Height += imgHeight;
					this.column2.push(item); //更新第2列图片数组
				}
				this.loadingCount = this.loadingCount - 1; //当前需要再次加载图片的数量减1
				if (this.loadingCount == 0) {
					this.imgArr = []; //如果当前需要再次加载图片的数量为0 就将 需要加载的图片数组清空
				}
			},
			delect(e) {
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
							uni.hideLoading()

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
			getStorageopenid() {
				const value = uni.getStorageSync('openid');

				this.openid = value



			},

			getArtcles() {
				this.imgArr = []
				this.column1 = [];
				this.column2 = [];
				let status = 1;
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmyallarticle?openid=" +
						this.openid + '&&status=' + status,
					success: (res) => {
						console.log(res);

						this.imgArr = res.data.data


					}
				})
			},
		}
	};
</script>

<style>
	.img_item {
		width: 48%;
		margin: 1%;
		display: inline-block;
		vertical-align: top;

	}

	.img_item image {

		border-radius: 15rpx;

	}

	.userphoto image {

		position: absolute;

		width: 70rpx;
		height: 70rpx;
		border-radius: 100rpx;
		margin-left: 12rpx;
		margin-top: -125rpx;

	}

	.username {
		position: relative;
		top: -110rpx;
		left: 100rpx;
		color: aliceblue;

	}

	.title {
		position: relative;
		top: -10rpx;
		margin-left: 14rpx;

		overflow: hidden;
		text-overflow: ellipsis;
		text-overflow: ellipsis;
		/* 超出部分省略号 */
		display: -webkit-box;
		/** 对象作为伸缩盒子模型显示 **/
		-webkit-box-orient: vertical;
		/** 设置或检索伸缩盒对象的子元素的排列方式 **/
		-webkit-line-clamp: 1
	}

	.dianz image {
		width: 20rpx;
		height: 20rpx;
	}
</style>