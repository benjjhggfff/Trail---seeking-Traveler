<template>
	<view>


		<map  :class="mapfull?'mapfull':'position'" :latitude="latitude" :longitude="longitude" :polyline="polyline"
			scale="15"   :markers="markers" :show-location="true" @poitap="tapmap" style="border-radius: 20rpx;">
		</map>



		<uni-notice-bar show-icon :text="'当前位于  '+ mycity" />
		<scroll-view scroll-x class="bg-white nav">
			<view class="flex text-center">
				<view class="cu-item flex-sub" :class="index==TabCur?'text-blue cur':''" v-for="(item,index) in Tab"
					:key="index" @tap="tabSelect" :data-id="index">
					{{item.status}}
				</view>
			</view>
		</scroll-view>
		<view class="" v-if="TabCur===0">
			<view class=""
				style="background-color: #fff;margin-top: -20rpx;width: 710rpx; margin-left: 20rpx;border-radius: 10rpx;height: 50rpx;"
				v-if="!value">
				<view class="" style="margin-left: 20rpx;margin-top: 25rpx;">
					<text class="text-grey">待点亮</text>
				</view>

			</view>

			<view class="cu-list menu-avatar"
				style="margin-top: 0rpx;width: 710rpx;border-radius: 15rpx;margin-left: 20rpx;"
				v-for="(item,index) in mylightcity" :key="index">
				<view class="cu-item" v-if="item.Start===0">
					<view class="cu-avatar radius lg" :style="[{ backgroundImage:'url(' + avatarUrl + ')' }]"></view>
					<view class="text-grey" style="display: flex;">
						<view class="text-cut" style="margin-left: -550rpx;margin-top: -20rpx;color: #6295d8;">
							{{mycity}}
						</view>
						<view class="" style="margin-top: 20rpx;margin-left: -85rpx;">
							<uni-rate :touchable="false" :value="0" @change="onChange" :readonly="okaccess" />
						</view>

						<view class="" style="margin-left: 220rpx;" @click="Okaccess">
							去点亮
						</view>
					</view>
				</view>

			</view>
		</view>

		<view class="" v-if="TabCur===1">
			<view class=""
				style="background-color: #fff;margin-top: -20rpx;width: 710rpx; margin-left: 20rpx;border-radius: 10rpx;height: 50rpx;"
				v-if="!value">
				<view class="" style="margin-left: 20rpx;margin-top: 25rpx;">
					<text class="text-grey">我的点亮</text>
				</view>

			</view>

			<view class="cu-list menu-avatar"
				style="margin-top: 0rpx;width: 710rpx;border-radius: 15rpx;margin-left: 20rpx;"
				v-for="(item,index) in mylightcity" :key="index">
				<view class="cu-item" v-if="item.Start!=0">
					<view class="cu-avatar radius lg" :style="[{ backgroundImage:'url(' + avatarUrl + ')' }]"></view>
					<view class="text-grey" style="display: flex;">
						<view class="text-cut" style="margin-left: -550rpx;margin-top: -20rpx;color: #6295d8;">
							{{item.lightcity}}
						</view>
						<view class="" style="margin-top: 20rpx;margin-left: -85rpx;">
							<uni-rate :touchable="false" :value="item.Start" @change="onChange" :readonly="okaccess" />
						</view>

						<view class="" style="margin-left: 220rpx;">
							已点亮
						</view>
					</view>
				</view>

			</view>
		</view>




	</view>
</template>

<script>
	import amap from "../../node_modules/amap-wx.130";

	export default {
		data() {
			return {
				// 目的地
				mylightcity: [],
				avatarUrl: '',
				TabCur: 0,
				scrollLeft: 0, //导航
				Tab: [{
						status: '未点亮'
					},
					{
						status: '已点亮'
					}
				],
				okaccess: false,
				//风景
				view: [],
				mapfull: false,
				mycity: '',
				district: '',
				Weather: [], //天气
				title: 'map',
				latitude: 39.909,
				longitude: 116.39742,
				covers: [{
					id: 9, // 修改此处
					height: 40,
					width: 30,
					latitude: 39.909,
					longitude: 116.39742,
					// iconPath: '../../../static/location.png'
				}, {
					id: 10, // 添加id属性
					height: 40, // 添加height属性
					width: 30, // 添加width属性
					latitude: 39.90,
					longitude: 116.39,
					// iconPath: '../../../static/location.png'
				}],
				value: '',
				allArea: [],
				allNewArea: [],
				hotcity: [],
				Gethotcity: [],
				openid: '',
				id: '',

				rateValue: 0,



				// 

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


			that.amapPlugin = new amap.AMapWX({
				key: 'b7195dea907bf8147038308c93c6d08a' // 在高德中申请的微信小程序key
			});
			that.amapPlugin.getRegeo({
				type: 'gcj02',
				success: (res) => {
					const latitude = res[0].latitude;
					const longitude = res[0].longitude;
					that.longitude = longitude;
					that.latitude = latitude;
					console.log(res);
					that.mycity = res[0].regeocodeData.addressComponent.city
					that.district = res[0].regeocodeData.addressComponent.district

					uni.request({
						method: "POST",
						url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/lightcity',
						data: {
							openid: e.openid,
							lightcity: that.mycity,
							Start: 0

						},
						success: (res) => {
							that.mylightcity = res.data.data.mycity.data
							console.log(res.data.data);
						}
					})

				},
				fail: (res) => {
					console.log(JSON.stringify(res));
				}
			});

		},
		methods: {



			Mapfull() {
				this.mapfull = !this.mapfull;
				if (this.mapfull) {
					uni.hideTabBar()
				}
			},


			tapmap(e) {
				console.log(e);
			},
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			onChange(e) {
				console.log('rate发生改变:' + JSON.stringify(e))
				// console.log(this.rateValue);
				this.value = e.value
			},

			Okaccess() {

				this.okaccess = true;
				this.lightcity();
			},
			//点亮城市
			lightcity() {
				uni.request({
					method: "POST",
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/lightcity',
					data: {
						openid: this.openid,
						lightcity: this.mycity,
						Start: this.value
					},
					success: (res) => {
						this.mylightcity = res.data.data.mycity.data;
						this.$nextTick(() => {
							console.log(this.mylightcity); // 确保视图更新后再次检查数据
						});
					},
					fail: (err) => {
						console.error('请求失败:', err);
					}
				});
			}


		}
	}
</script>

<style lang="scss">
	// 
	.position {
		width: 770rpx;
		height: 700rpx;

	}

	.mapfull {
		width: 770rpx;
		height: 1300rpx;
	}

	// 搜索
	.lookfor input {
		position: absolute;
		top: 8rpx;
		left: 30rpx;
		width: 360rpx
	}

	.img image {
		margin-left: 490rpx;
		margin-top: -5rpx;
		width: 60rpx;
		height: 60rpx;

	}

	.lookfor {

		position: absolute;
		top: 760rpx;

		background-color: #fff;
		border-radius: 50rpx;
		border: darkgrey solid 1rpx;
		margin-left: 100rpx;
		height: 60rpx;
		width: 550rpx;
		margin-bottom: 140rpx;
	}

	.lookfor text {
		margin-left: -90rpx;
		position: absolute;
		top: 8rpx;
	}

	.temperature {
		margin-left: 570rpx;
		position: absolute;
		top: -8rpx;
	}

	// 全屏控制
	.Mapfull {
		border: #bcbcbc solid 1rpx;
		width: 70rpx;
		margin-left: 360rpx;
		margin-top: 35rpx;
	}

	.Mapfullup {
		position: absolute;
		border: #bcbcbc solid 1rpx;
		width: 70rpx;
		top: 35rpx;
		left: 340rpx;

	}

	.row-item image {

		margin-top: 90rpx;
		display: flex;
		margin-left: 33rpx;
		width: 70rpx;
		height: 70rpx;
		flex-direction: column;
	}



	.img image {
		margin-left: 640rpx;
		margin-top: 6rpx;
		width: 50rpx;
		height: 50rpx;

	}

	.row-item {

		flex: 1 1 25%;
		text-align: center;

		//每个元素宽度占比父类的三分之一
		height: 150rpx;
		line-height: 80rpx;


	}


	.row-parent {

		margin-left: 30rpx;
		// margin-top: 20rpx;
		position: absolute;
		top: 745rpx;
		width: 700upx;
		height: 150upx;
		display: flex;
		flex-direction: row; //设置布局方向为水平
		flex-wrap: wrap;

	}
</style>