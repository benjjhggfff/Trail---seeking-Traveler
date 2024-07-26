<template>
	<view>
		<scroll-view scroll-x class="bg-white nav">
			<view class="flex text-center">
				<view class="cu-item flex-sub" :class="index==TabCur?'text-orange cur':''" v-for="(item,index) in Tab" :key="index" @tap="tabSelect" :data-id="index">
					{{item.name}}
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			
				return {
					TabCur: 0,
					scrollLeft: 0,
					Tab:[
						{name:"全部"},
						{name:"待使用"},
						{name:"待点评"},
						{name:"已取消"}
					]
				};
			
		},
		methods: {
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			}
		}
	}
</script>

<style lang="scss">
.text-orange {
	color:#4d8fb5; /* 绿色字体颜色 */
	font-size: 32rpx;
	margin-left: 20rpx;
	
}
</style>
