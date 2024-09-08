<template>
	<view class="container">
		<view class="" v-for="(item,index) in myMakeSign" :key="index">
			<navigator :url="`/pages/viewdetail/viewdetail?maakeSignid=${item._id}`">
				<uni-card padding="0" spacing="0">
					<template v-slot:cover>
						<view class="custom-cover">
							<image class="cover-image" mode="aspectFill" :src="item.img">
							</image>
							<view class="cover-content">
								<text class="uni-subtitle uni-white">{{item.position}}</text>
							</view>
						</view>
					</template>
					<uni-list>
						<uni-list-item :title="item.content" showArrow></uni-list-item>

					</uni-list>

				</uni-card>
			</navigator>
		</view>
	</view>
</template>




<script>
	export default {
		components: {},
		data() {
			return {
				cover: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg',
				avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
				openid: '',
				avatarUrl: '',
				myMakeSign: [],
			}
		},
		onLoad(e) {
			var that = this;

			that.openid = e.openid
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			that.avatarUrl = e.avatarUrl
			that.myMakesign()
		},
		methods: {

			myMakesign() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/MyMakeSign?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data.data);
						this.myMakeSign = res.data.data
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	.container {}

	.custom-cover {
		flex: 1;
		flex-direction: row;
		position: relative;
	}

	.cover-content {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 40px;
		background-color: rgba($color: #000000, $alpha: 0.4);
		display: flex;
		flex-direction: row;
		align-items: center;
		padding-left: 15px;
		font-size: 14px;
		color: #fff;
	}

	.card-actions {
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;
		height: 45px;
		border-top: 1px #eee solid;
	}

	.card-actions-item {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.card-actions-item-text {
		font-size: 12px;
		color: #666;
		margin-left: 5px;
	}

	.cover-image {
		flex: 1;
		height: 200px;
		width: 730rpx;
	}

	.no-border {
		border-width: 0;
	}
</style>