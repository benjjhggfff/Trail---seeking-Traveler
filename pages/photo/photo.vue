<template>
	<view>
		<view class="" style="display: flex;">



			<view class="" style=" display: flex;flex-wrap: wrap;">
				<view class="" style="height: 420rpx; margin-left: 30rpx;">
					<view @click="create" class=""
						style="height: 320rpx;width: 320rpx; margin-left: 20rpx; background-color: #DDDDDD;margin-top: 20rpx;border-radius: 20rpx;">
						<image src="../../static/images/添加.png" mode=""
							style="height:80rpx;width: 80rpx; margin-top: 100rpx; margin-left: 116rpx; "></image>
						<view class="" style="margin-left: 105rpx;">
							新建相册
						</view>
					</view>
				</view>
				<view class="" style="height: 420rpx; margin-left: 30rpx;" v-for="(item,index) in photolist"
					:key="index">
					<view class="" style="height: 320rpx;width: 320rpx; margin-top: 20rpx;border-radius: 20rpx;"
						@touchstart="Touchstart" @touchend="Touchend" data-target="ChooseModal">

						<view class="" @click="NAv" :data-id='item._id'>
							<image :src="item.cover" mode=""
								style="height:300rpx;width: 300rpx; margin-top: 10rpx; margin-left: 10rpx; border-radius: 20rpx; ">
							</image>
						</view>

					</view>

					<view class="" style="margin-left: 24rpx; color: black;text-align: center;">
						{{item.name}}张
					</view>
					<view class="" style="margin-left: 24rpx; color: gray; font-size: 20rpx;">
						{{item.photo.length}}
					</view>
				</view>


			</view>

		</view>

		<view class="cu-modal bottom-modal" :class="modalName=='ChooseModal'?'show':''" @tap="hideModal">
			<view class="cu-dialog" @tap.stop="">
				<view class="cu-bar bg-white">
					<view class="action text-blue" @tap="hideModal">取消</view>
					<!-- <view class="action text-blue" @tap="hideModal" @click="makesure" >确定</view> -->
				</view>
				<view class="grid col-3 padding-sm">
					<view v-for="(item,index) in checkbox" class="padding-xs" :key="index" style="margin-left: 80rpx;">
						<button class="cu-btn blue lg block" :class="item.checked?'bg-blue':'line-blue'"
							@click="makesure" style="text-align: justify;" @tap="ChooseCheckbox"
							:data-value="item.value"> {{item.name}}
							<view class="cu-tag sm round" :class="item.checked?'bg-white text-blue':'bg-blue'"
								v-if="item.hot">HOT</view>
						</button>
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
				openid: '',
				photolist: [],
				id: '',
				modalName: null,
				CustomBar: this.CustomBar,
				checkbox: [{
					value: 0,
					name: '删除相册',
					checked: false,
					hot: false,
				}, {
					value: 1,
					name: '查看相册',
					checked: false,
					hot: false,
				}],
				islongPress: false,
				timer: null,
			};


		},
		onLoad(e) {
			console.log(e);
			this.openid = e.openid
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			this.getphoto()
		},
		methods: {

			//获取用户相册
			getphoto() {
				console.log('ggg');
				uni.request({

					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallAlbum?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.photolist = res.data.data
					}

				})
			},

			create() {
				uni.navigateTo({
					url: '/pages/newAlbum/newAlbum'
				})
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
			NAv(e) {
				var _id = e.currentTarget.dataset.id
				this.id = e.currentTarget.dataset.id
				if (!this.isLongPress) { // 只有当不是长按时才执行点击事件
					uni.navigateTo({
						url: '/pages/photoDetail/photoDetail?_id=' + _id
					});
				}
			},

			// 删除评论//长按事件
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
				var value = e.currentTarget.dataset.value;
				if (value === 0) {
					//
					uni.request({
						url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/delectAlbum?_id=' +
							this.id,
						success: (res) => {
							console.log(res);
							this.photolist = res.data.data
							this.hideModal()
						}
					})

				} else {
					//查看
					this.hideModal()
					uni.navigateTo({
						url: '/pages/photoDetail/photoDetail?_id=' + this.id
					});
				}
			}
		}



	}
</script>

<style lang="scss">
	page {
		background-color: #fff;
	}
</style>