<template>
	<view class="">
		<view class="box1">
			<view class="" style="background-color: #fff;width: 760rpx;height: 100rpx; margin-left: 0rpx;">
				<view class="lookfor" style="border: darkgrey solid 1rpx;margin-left: 25rpx;">

					<view class="img" style="margin-left: 10rpx;">

						<input type="text" @input="autoSearch" placeholder="搜索" v-model="value"
							style="margin-left: 10rpx; ">
					</view>

					<image src="../../static/images/搜索.png" mode="" @click="valuefor(value)"
						style="height: 80rpx; width: 80rpx; margin-left: 600rpx;margin-top: -10rpx;"></image>



				</view>
			</view>


			<view class="cu-item" :class="menuArrow?'arrow':''"
				style=" margin-top: 10rpx; width: 710rpx; margin-left: 20rpx; border-radius: 30rpx; background-color: #fff;height: 230rpx;"
				v-if="!value">
				<view class="content"
					style="margin-left: 20rpx;margin-top: 10rpx;width: 200rpx;height: 30rpx;display: flex;">
					<!-- <text class="cuIcon-tagfill text-red  margin-right-xs"></text> -->
					<view class="" style="width: 120rpx;">
						<text class="text-grey">搜索记录</text>
					</view>

					<view class="cu-tag round bg-olive light" style="margin-top: -5rpx;margin-left: 15rpx;"
						@click="clearRecord">
						清空
					</view>
				</view>
				<view class="" style="display: flex;flex-wrap: wrap ;margin-top: 25rpx;">
					<view class="" style="margin-top: 0rpx;margin-left: 10rpx; height: 40rpx;display: flex; ;"
						v-for="(item,index) in record" :key='index'>

						<view class="cu-tag round" :class="['bg-' + getColor(index), 'light']" @click="valuefor(item)"
							style="margin-left: 20rpx;">
							{{ item }}
						</view>
					</view>
				</view>


			</view>

		</view>

		<view class="rement" style="background-color: #fff; width: 710rpx; margin-left: 20rpx;" v-if="!value">
			<view class="title" style="margin-bottom: 20rpx;margin-left: 20rpx;">
				<text class="text-grey" style="margin-top: 20rpx;">热门搜索</text>
			</view>
			<view class="" style="border-bottom: darkgrey solid 1rpx; width: 705rpx; margin-left: 20rpx;"></view>

			<view class="padding">
				<view class="avatar-container">

					<view class="cu-avatar round lg margin-left" v-for="(item,index) in Gussyoulaike" :key="index"
						@click="valuefor(item.name)" :style="[{ backgroundImage:'url(' +item.scr + ')' }]">
						<!-- <view class="cu-tag badge" :class="index%2==0?'cuIcon-female bg-pink':'cuIcon-male bg-blue'">
					</view> -->
						<view class="username">
							{{item.name}}
						</view>
					</view>

				</view>
			</view>

		</view>


		<!-- 猜你喜欢 -->

		<view class=""
			style="background-color: #fff;margin-top: -20rpx;width: 710rpx; margin-left: 20rpx;border-radius: 10rpx;height: 50rpx;"
			v-if="!value">
			<view class="" style="margin-left: 20rpx;margin-top: 25rpx;">
				<text class="text-grey">猜你喜欢</text>
			</view>

		</view>

		<view class="cu-list menu-avatar" v-for="(item,index) in hotcity" :key="index" v-if="!value"
			style="margin-top: 0rpx;width: 710rpx;border-radius: 15rpx;margin-left: 20rpx;">
			<view class="cu-item">
				<view class="cu-avatar radius lg" :style="[{ backgroundImage:'url(' +item.scr + ')' }]"
					@click="valuefor(item.name)"></view>
				<view class="text-grey" style="display: flex;">
					<view class="text-cut" style="margin-left: -550rpx;margin-top: -20rpx;color: #6295d8;">{{item.name}}
					</view>
					<view class="" style="margin-top: 20rpx;margin-left: -85rpx;">
						<uni-rate :readonly="true" :value="5" :size="18" />
					</view>


				</view>
			</view>

		</view>





		<!--搜索提示 -->



		<view class="guessyourloke" v-for="(item,index) in allArea" :key="index">

			<view class="title" v-html="item.addressHtml" @click="gotoguiderDetail(item._id)"
				style="margin-left: 50rpx;">

				<view class="cu-item" :class="menuArrow?'arrow':''">

					<text class="cuIcon-discoverfill text-orange"></text>
					<text class="text-grey">{{item.address}}</text>

				</view>


				</navigator>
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
				value: '',
				allArea: [],
				allNewArea: [],
				hotcity: [],
				Gethotcity: [],
				id: '',
				record: [],
				Gussyoulaike: [],
				avatar: [
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big10001.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big81005.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big25002.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big91012.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big10001.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big81005.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big25002.jpg',
					'https://ossweb-img.qq.com/images/lol/web201310/skin/big91012.jpg',
				],
				rateValue: 0

			};
		},
		onLoad() {
			this.getsuershare();
			this.getrecord()
			this.gussyoulaike()
			this.gethotcity();
			setTimeout(() => {
				this.rateValue = 3
			}, 1000)
		},
		methods: {
			// 获取本都搜索记录
			getrecord() {
				// 检查this.record是否已定义且不为null
				if (this.record === undefined || this.record === null) {
					// 如果this.record未定义或为null，初始化为空数组
					this.record = [];
					// 同时，将空数组存储到本地存储，以确保键存在
					uni.setStorage({
						key: 'record',
						data: this.record
					});
				} else {
					// 如果this.record已定义，尝试从本地存储获取数据
					uni.getStorage({
						key: 'record', // 确保key是字符串类型
						success: (res) => {
							// 如果存储中存在数据，更新this.record
							this.record = res.data;
						},
						fail: (err) => {
							console.error('Error getting storage:', err);
							// 处理获取存储失败的情况，例如重新初始化this.record
							this.record = [];
						}
					});
				}
			},

			// 搜索
			gotoguiderDetail(id) {

				const exists = this.record.some(item => item === this.value);
				if (!exists) {
					this.record.push(this.value)
				}
				uni.navigateTo({
					url: '/pages/articledetail/articledetail?id=' + id,
					success: (res) => {
						uni.setStorage({
							key: 'record',
							data: this.record,
						})
					}
				})


			},
			clearRecord() {
				// 清空 record 数组
				this.record = [];
				// 更新本地存储
				uni.setStorage({
					key: 'record',
					data: this.record
				});
				// 可以添加额外的逻辑，例如发送请求或更新 UI
			},
			// 获取颜色
			getColor(index) {
				// 使用 index 来决定颜色，周期为三
				const colors = ['orange', 'olive', 'blue'];
				return colors[Math.floor(index / 3) % colors.length];
			},
			valuefor(item) {
				var that = this
				if (item) {
					that.value = item
				}

				const exists = that.record.some(item => item === that.value);
				if (!exists) {
					that.record.push(that.value)
				}


				uni.navigateTo({
					url: '/pages/lookforresult/lookforresult?value=' + that.value + '&&type=1',
					success: () => {
						uni.setStorage({
							key: 'record',
							data: that.record,
						})

					}
				})

			},

			getvalue(e) {
				console.log(e.target.value);
				this.value = e.target.value
			},
			getsuershare() {
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallArticle?status=1",
					method: "POST",
					success: (res) => {
						console.log(res);
						// this.allArea=res.data.data,
						this.allNewArea = res.data.articles
					}

				})
			},
			gethotcity() {
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/hotcity/get",
					method: "POST",
					success: (res) => {
						console.log(res);
						// this.allArea=res.data.data,
						this.Gethotcity = res.data.data
						this.hotcity = res.data.data
					}

				})
			},
			gussyoulaike() {
				uni.request({
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/hotcity/get",
					method: "POST",
					success: (res) => {
						console.log(res);
						// this.allArea=res.data.data,
						this.Gussyoulaike = res.data.data

					}

				})
			},
			//模糊搜索
			autoSearch() {
				if (this.value) {
					this.hotcity = []
				} else {
					this.hotcity = this.Gethotcity
				}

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
			onChange(e) {
				console.log('rate发生改变:' + JSON.stringify(e))
				// console.log(this.rateValue);
			}



		}
	}
</script>

<style lang="scss">
	.box1 {
		height: 250rpx;
		background: #F5F5F5;
	}

	.lookfor {

		position: absolute;
		top: 15rpx;

		background-color: #fff;
		border-radius: 50rpx;
		margin-left: 30rpx;
		height: 60rpx;
		width: 600rpx;

	}

	.lookfor input {
		position: absolute;
		top: 15rpx;




	}

	.img image {
		margin-left: 640rpx;
		margin-top: 6rpx;
		width: 50rpx;
		height: 50rpx;

	}

	.shareimg {
		position: relative;
		width: 48%;
		padding: 5px;
		box-sizing: border-box;
		float: left;
		background: #fff;
		margin: 2px 1%;

		height: 480rpx;
	}

	.shareimg image {
		width: 220%;
		height: 355rpx;
		border-radius: 20rpx;
	}

	.cancel {
		position: absolute;
		right: -80rpx;
		top: 15rpx;
	}

	.userphoto image {

		position: absolute;
		top: 380rpx;
		left: 20rpx;
		width: 70rpx;
		height: 70rpx;
		border-radius: 100rpx;
		margin-left: 15rpx;
		margin-top: -20rpx;

	}

	.avatar-container {
		margin-left: -25rpx;
		height: 130rpx;
		width: 100%;
		/* 设置容器宽度为100% */
		overflow-x: auto;
		/* 设置水平溢出时显示滚动条 */
		white-space: nowrap;
		/* 防止换行 */
	}

	.username {
		height: 90rpx;
		color: grey;
		font-size: 28rpx;
		margin-top: 180rpx;
	}
</style>