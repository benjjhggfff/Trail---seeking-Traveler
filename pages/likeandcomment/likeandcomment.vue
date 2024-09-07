<template>
	<view>

		<view v-for="(item,index) in allData" :key="index" style="margin-top: 2rpx;">
			<view class="cu-list menu-avatar" v-for="(item1,index1) in INFO" :key="index1">

				<view class="cu-item" v-if="item1.openid===item.openid">

					<view class="cu-avatar round lg" :style="[{ backgroundImage:'url(' +item1.avatarUrl + ')' }]">

					</view>
					<view class="content">
						<view class="text-grey">
							<view class="text-cut">{{item1.nickName}}</view>

						</view>
						<view class="text-gray text-sm flex">
							<view class="text-cut">
								{{item.msg}}&nbsp;{{item.title}}&nbsp;{{item.comment}}
							</view>
						</view>
					</view>
					<view class="" style="height: 50rpx;">
						<button plain="" style="border-radius: 25rpx;text-align: center;font-size: 20rpx;"
							size="mini">关注</button>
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
				INFO: [],
				openid: '',
				allData: []
			};
		},
		onLoad(e) {
			this.openid = e.openid
			this.get()
		},
		methods: {

			get() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallLikeComment?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.INFO = res.data.data.user
						this.allData = res.data.data.allData

						uni.setStorage({
							key: 'info',
							data: this.allData.length
						})

					}
				})
			}
		}
	}
</script>

<style lang="scss">
	page {
		background-color: #fff;
	}
</style>