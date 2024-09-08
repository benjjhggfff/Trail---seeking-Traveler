<template>
	<view>
		<pubu ref='waterfall' :list='requiredData' :user='UserInfo'>

		</pubu>

	</view>
</template>

<script>
	import pubu from '@/components/TPlus-waterfall/TPlus-waterfall.vue';
	export default {
		components: {

			pubu

		},
		data() {
			return {

				UserInfo: [],
				openid: '',
				list: [],
				imgArr: [],
				requiredData: [], // 存放模拟加载的数据,
			};

		},
		onLoad(e) {
			this.openid = e.openid
			this.getArtcles()
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			setTimeout(() => {
				this.list = this.requiredData;

			}, 500)

		},
		methods: {
			getArtcles() {
				let status = 1;
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getmyallarticle?openid=" +
						this.openid + '&&status=' + status,
					success: (res) => {
						console.log(res);
						this.requiredData = res.data.data
					}
				})
			},






		},
	}
</script>

<style lang="scss">

</style>