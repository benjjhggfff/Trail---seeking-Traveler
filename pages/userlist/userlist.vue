<template>
	<view>

		<view class="cu-list menu-avatar" v-for="(item,index) in newuser" :key="index" style="margin-top: 2rpx;"
			v-if="item.openid!=openid">
			<view class="cu-item">
				<view class="cu-avatar round lg" :style="[{ backgroundImage:'url(' + item.avatarUrl + ')' }]">>

				</view>
				<view class="content">
					<view class="text-grey">
						<view class="text-cut">{{item.nickName}}</view>

					</view>
					<view class="text-gray text-sm flex">
						<view class="text-cut">
							{{item.word}}
						</view>
					</view>
				</view>
				<view class="" style="margin-top: 0rpx; margin-left: 20rpx; " v-if="openidB!=openid">
					<button @click="addfirend" size="mini" v-if="!show"
						style="height: 45rpx;text-align: center; ">关注</button>
					<button @click="addfirend" size="mini" style="height: 45rpx;text-align: center; "
						v-if="show">已关注</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				newuser: [],
				openid: '',
				show: ''
			};
		},
		onLoad(e) {
			this.getnewuser()
			this.judgeflow()
			this.openid = e.openid
		},
		methods: {
			getnewuser() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getuser?openid=' +
						this.openid,
					success: (res) => {
						this.newuser = res.data.data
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
		}
	}
</script>

<style lang="scss">

</style>