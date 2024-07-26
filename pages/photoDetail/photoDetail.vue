<template>
	<view>
		<view class="" style="display: flex;margin-top: 20rpx;margin-left: 30rpx;">
			<view class=""
				style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;">

			</view>
			<view class="" style=" margin-left: 10rpx;display: flex;">
				<navigator :url="`/pages/newAlbum/newAlbum?value=1&&id=${id}`">
					<view class=""
						style="width: 140rpx; height: 40rpx;text-align: center; border-radius: 30rpx; background-color: lightsteelblue;color: #fff;">
						继续上传
					</view>
				</navigator>
			</view>
			<view class=""
				style="background-color: lightsteelblue; width: 20rpx;height: 20rpx;border-radius: 100rpx;margin-top: 10rpx;margin-left: 6rpx;">

			</view>
		</view>
		<view class="" style=" display: flex;flex-wrap: wrap;">
			<view class="" style="height: 510rpx; margin-left: 5rpx;" v-for="(item,index) in photolist" :key="index">
				<view class="" style="height: 320rpx;width: 360rpx; margin-top: 40rpx;border-radius: 20rpx;">

					<view class="" style="margin-top: 20rpx;height: 510rpx;" @tap="ViewImage"
						:data-url="photolist[index]">
						<image :src="item" mode=""
							style="height:500rpx;width: 345rpx; margin-top: 30rpx; margin-left: 20rpx; border-radius: 20rpx; ">
						</image>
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
				id: '',
				photolist: [],
			};
		},
		onLoad(e) {
			this.id = e._id
			this.getphoto()
		},
		methods: {
			getphoto() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getAlbumphoto?_id=' +
						this.id,
					success: (res) => {
						this.photolist = res.data
					},
					fail: (err) => {
						console.log(err);
					}
				})
			},
			ViewImage(e) {
				uni.previewImage({
					urls: this.photolist,
					current: e.currentTarget.dataset.url
				});
			},
		}
	}
</script>

<style lang="scss">

</style>