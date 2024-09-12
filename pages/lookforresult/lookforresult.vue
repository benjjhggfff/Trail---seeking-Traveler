<template>
	<view>
		<view class="" v-if="type==1">
			<pubu ref='waterfall' :list='allArea' :user='alluer'></pubu>
		</view>
		<view class="" v-else>




			<view class="video-item" v-for="(item,index) in videolist" :key="index"
				style="margin-top: 10rpx; height: 450rpx; width: 345rpx;margin-left: 23rpx;">
				<view class="">
					<navigator :url="'/pages/videofull/videofull?id='+item._id">
						<!-- <video :src="item.url" :controls=contrl  title="飞行小猪" @click="gotoful" :show-center-play-btn=show object-fit='fil'> -->
						<image :src="item.imgList[0]" mode=""
							style="height: 370rpx;width: 310rpx; border-radius: 20rpx; margin-left: 10rpx; margin-top: 15rpx;">
						</image>


						<view class="title"
							style="text-align: center;overflow: hidden;text-overflow: ellipsis;width: 345rpx;">
							{{item.title}}
						</view>
					</navigator>
				</view>

			</view>


		</view>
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

				alluer: [],
				allNewArea: [],
				allArea: [],
				value: '',
				openid: '',
				list: [],
				imgArr: [],
				requiredData: [], // 存放模拟加载的数据,
				videolist: [],
				type: ''
			};

		},
		onLoad(e) {
			this.value = e.value
			this.type = e.type
			if (e.type == 1) {
				this.getArtcles()
				setTimeout(() => {
					this.list = this.allArea;

				}, 500)
			} else {
				this.getvlog(e.id)
			}



		},
		methods: {

			getArtcles() {
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallArticle?status=1",
					method: "POST",
					success: (res) => {
						console.log(res);
						// this.allArea=res.data.data,
						this.allNewArea = res.data.articles,
							this.alluer = res.data.user
						if (this.allNewArea) {
							this.autoSearch(this.value)
						}
					}

				})
			},
			getvlog(id) {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getAvlog?_id=' + id,
					success: (res) => {
						this.videolist = res.data.data

					},
					fail: (err) => {
						console.log(err);
					}
				})
			},
			autoSearch(value) {


				// 清空搜索结果数组
				this.allArea = [];

				// 关键词过滤
				const searchKeyword = this.value.toLowerCase().trim();
				if (searchKeyword !== '') {
					// 使用数组的 filter 方法，将过滤后的结果重新赋值给 this.allArea
					this.allArea = this.allNewArea.filter(item =>

						item.title.toLowerCase().includes(searchKeyword)
					);
				}

				this.$forceUpdate();
				this.changeColor(this.allArea)
			},
			changeColor(result) {
				if (this.value) {
					let replaceReg = new RegExp(this.value, "ig");
					result.forEach((item, index) => {
						result[index].addressHtml = item.title.replace(replaceReg,
							`<span style="color: #4d91cc">$&</span>`);
						// 如果需要，也可以对用户名进行相同的处理
						// result[index].usernameHtml = item.username.replace(replaceReg, `<span style="color: #FDAD4E">$&</span>`);
					});
				}
				return result;
			},

		},

	}
</script>

<style lang="scss">

</style>