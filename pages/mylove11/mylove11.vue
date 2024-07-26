<template>
	<view>
		<scroll-view scroll-x class="bg-white nav">
			<view class="flex text-center">
				<view class="cu-item flex-sub" :class="index==TabCur?'text-orange cur':''" v-for="(item,index) in Tab"
					:key="index" @tap="tabSelect" :data-id="index">
					{{item.name}}
				</view>
			</view>
		</scroll-view>

		<!-- 游记 -->
		<view class="" v-if="TabCur===0">

		</view>
		<!-- 景点 -->

		<view class="" v-if="TabCur===1">

		</view>
		<!-- 活动 -->
		<view class="" v-if="TabCur===2">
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
				acivity: [],
				TabCur: 0,
				scrollLeft: 0,
				Tab: [{
						name: "游记"
					},
					{
						name: "景点"
					},
					{
						name: "活动"
					}

				]


			};
		},
		onLoad(e) {
			this.openid = e.openid
			this.getmyactivity();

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
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
		}
	}
</script>

<style lang="scss">

</style>