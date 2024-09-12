<template>
	<view>
		<view class="" @click="returnA" style="margin-top: 0rpx;position: absolute;top: 40rpx;left: 10rpx;">
			<image src="/static/images/上一步.png" mode="" style="width: 80rpx;height: 80rpx;margin-left: 0rpx;">
			</image>
		</view>
		<!-- 		<picker mode="region" @change="bindPickerChange" :value="index">
			<view>{{index}}</view>
			<view class="">

				<image src="../../static/images/24gl-swapHorizontal3.png" mode=""
					style="width: 55rpx;height: 55rpx; position: absolute;top: 275rpx;left: 260rpx;"></image>
			</view>
		</picker> -->


		<view class="where">
			<image src="../../static/images/定位_.png" mode=""></image>
			<view class="mycity" style="">
				{{mycity}}
			</view>



			<view class="district" style="">
				{{district}}
			</view>



			<view class="Weather">
				{{Weather[1].temperature}}
				<view class="Weather2">
					{{Weather[1].weather}} &nbsp;空气{{Weather[1].air_quality}}
				</view>
			</view>
		</view>
		<scroll-view class="scroll-view" scroll-x="true" scroll-with-animation="true">
			<view class="item" v-for="(item, index) in Weather" :key="index">
				<view :class="item[1].date === today ? 'today' : ''">
					{{ item.date }}
				</view>

				<view class="" v-for="(itemclass, classIndex) in Weatherclass" :key="classIndex">
					<view v-if="itemclass.classname === item.weather" class="imgofweather">

						<image :src="itemclass.img.url" mode="" style="margin-top: 30rpx; "></image>
						<view class="" style="font-size: 30rpx;margin-left: 15rpx;">
							{{itemclass.classname}}
						</view>

						<view class="" style="font-size: 30rpx;margin-top: 30rpx;">
							{{item.temperature}}
						</view>
						<view class="" style="font-size: 30rpx;margin-top: 30rpx; margin-left: 25rpx;">
							{{item.air_quality}}
						</view>
					</view>
				</view>
			</view>
		</scroll-view>



	</view>
</template>

<script>
	export default {
		data() {
			return {
				Weather: [],
				mycity: " ",
				Weatherclass: [],
				today: " ",
				district: '',
				array: []
			};
		},
		onLoad(e) {
			this.mycity = e.city;
			this.district = e.district
			this.getWeather();
			this.getWeatherclass()
		},
		methods: {
			getWeather() {
				var that = this;
				uni.request({
					url: 'https://v2.api-m.com/api/weather?city=' + this.mycity,
					method: 'GET',
					success: (res) => {
						console.log(res);
						this.Weather = res.data.data.data
						this.today = res.data.data.data[1].date
					}
				})
			},
			getWeatherclass() {
				var that = this;
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/tianqi/get',
					method: 'GET',
					success: (res) => {
						console.log(res);
						this.Weatherclass = res.data.data

					}
				})
			},
			// 获取省市区


			bindPickerChange(e) {

				console.log('picker发送选择改变，携带值为', e.detail.value)
				this.array = e.detail.value
				this.index = e.detail.value
				this.district = e.detail.value[2]
				this.mycity = e.detail.value[1]
				this.getWeather();
				this.getWeatherclass()
			},
			returnA() {
				var pages = getCurrentPages(); // 当前页
				var prevPage = pages[pages.length - 2]; //上个页面
				uni.navigateBack({
					delta: 1,
					success() {
						// 使用 $vm 监听调用 上一页面的 list() 方法
						console.log('成功');
					}
				})
			},
		}
	}
</script>

<style lang="scss">
	page {
		background-image: url('https://ts1.cn.mm.bing.net/th/id/R-C.02137d18341a464a81c46fc71e79a03f?rik=QsLJ7sayaM7HKA&riu=http%3a%2f%2fn.sinaimg.cn%2fsinacn20117%2f609%2fw1080h1929%2f20190925%2f44db-ifaench1659607.jpg&ehk=D9LsxYw2mpdcQANW8TvH9P%2byp8Cl4mkSxqpzTj%2b%2bs7o%3d&risl=&pid=ImgRaw&r=0');
		background-size: cover;
		background-repeat: no-repeat;
	}

	// 
	.imgofweather image {
		width: 80rpx;
		height: 80rpx;

	}

	// 
	.where text {

		position: absolute;
		top: 260rpx;
		left: 320rpx;
		font-size: 50rpx;
		color: #fff;
	}

	.where image {
		position: absolute;
		left: 280rpx;
		top: 105rpx;
		width: 40rpx;
		height: 40rpx;
	}

	.Weather {
		color: #fff;
		font-size: 90rpx;
		position: absolute;
		top: 370rpx;
		left: 220rpx;

	}

	.Weather2 {
		color: #fff;
		font-size: 30rpx;
		margin-left: 60rpx;
		margin-top: 50rpx;
	}

	.scroll-view {
		white-space: nowrap;
		margin-top: 700rpx;
	}

	.item {
		display: inline-block;
		width: 80px;
		height: 300px;
		margin-left: 30rpx;
		color: #fff;
		font-size: 40rpx;
	}

	.district {

		margin-top: 100rpx;
		margin-left: 300rpx;
		color: #fff;
		font-size: 54rpx;

	}

	.mycity {
		margin-top: 100rpx;
		margin-left: 330rpx;
		color: #fff;
		font-size: 34rpx;
	}
</style>