<template>
	<view>


		<view class="content">

			<map class="order-map" :latitude="startPoint.latitude" :longitude="startPoint.longitude" show-location
				:polyline="polyline" @markertap="markertap" :key="polyline.length + new Date().getTime()"
				:markers="markers">
				<cover-view slot="callout">
					<block v-for="(item,index) in markers" :key="index">
						<cover-view class="customCallout" :marker-id="item.id">
							<cover-view class="customCalloutContent">
								{{item.title}}
							</cover-view>
						</cover-view>
					</block>
				</cover-view>
			</map>
			<view class="order-box" v-if="polyline[0]">
				<view class="search-start" v-if="endPoint.address">
					<view class="custom-style" v-for="item in btnList" :key="item.value"
						:class="{active:flag === item.value}" @click="selectRouteType(item.value)">
						{{item.name}}
					</view>
				</view>

				<view class="search-start" v-if="distance || duration">
					<u-icon name="file-text-fill" color="#1296db" size="17"></u-icon>
					<view class="start-name" style="">
						距离：{{distance}} 时间：{{duration}}
					</view>

				</view>


				<view class="" style="width: 720rpx;display: flex">
					<view class="search-box" @click="openChooseLocation"
						style="margin-top: 30rpx; width: 69%;height: 70rpx;">

						<view class="search-placeholder" style="border-radius: 30rpx; width: 600rpx;">
							重新选择
						</view>

					</view>
					<view class="custom-style" @click="cancel"
						style="margin-left:20rpx;font-size: 26rpx;width: 20%;margin-top: 40rpx;border:gainsboro 1rpx ;border-radius: 20rpx;">
						取消行程
					</view>
				</view>




			</view>
		</view>


		<view class="" style="margin-left: 40rpx;margin-top: 20rpx;" v-if="!polyline[0]">
			您在 <text style="color: #1296db">&nbsp;{{startPoint.name | fmtEndAddr}}</text>
		</view>
		<view class="lookfor" v-if="!polyline[0]">

			<view class="img" @click="openChooseLocation">
				<image src="../../static/images/搜索.png" mode=""></image>
				<input type="text" placeholder="请选择目的地">
			</view>
			<navigator :url="'/pages/moreWeather/moreWeather?city='+mycity+'&district='+district">
				<view class="temperature">
					{{Weather[1].temperature}}
				</view>
			</navigator>
		</view>




		<view class="row-parent" style="margin-top: 330rpx;" v-if="!polyline[0]">
			<view class="row-item " v-for="(item,index) in nav" :key="index" style=" margin-top: -320epx
					;">
				<navigator
					:url="'/pages/fujinclass/fujinclass?id='+item._id+'&longitude='+longitude+'&latitude='+latitude">
					<image :src="item.img.url" mode=""></image>
					<text style="margin-left: -35rpx;">{{item.classname}}</text>
				</navigator>
			</view>

		</view>
		<!-- //景区展示 -->



		<view class=" video" v-if="!polyline[0]">


			<view class="video-item" v-for="(item,index) in view" :key="index"
				style=" height: 520rpx; width: 380 rpx;margin-left: 10rpx;">
				<view class="" v-if="item.photos && item.photos.length > 0">
					<navigator
						:url="`/pages/viewdetail/viewdetail?id=${item.id}&&latitude=${latitude}&&longitude=${longitude}&&location=${item.location}`">
						<!-- <video :src="item.url" :controls=contrl  title="飞行小猪" @click="gotoful" :show-center-play-btn=show object-fit='fil'> -->
						<image :src="item.photos[0].url" mode=""
							style="height: 420rpx;width: 350rpx; border-radius: 20rpx; margin-left: 10rpx; margin-top: 15rpx;">
						</image>


						<view class="title"
							style="text-align: center;overflow: hidden;text-overflow: ellipsis;width: 345rpx;">
							{{item.name}}
						</view>
					</navigator>
				</view>

			</view>



		</view>





	</view>
</template>

<script>
	import amap from "../../node_modules/amap-wx.130";
	// import uniIcons from "@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue";
	import amapFile from "@/amap-wx.130.js";




	export default {

		data() {
			return {
				// 目的地
				destination: '',
				nav: [],
				//风景
				view: [],
				latitude: '',
				longitude: ' ',
				mycity: '',
				district: '',
				Weather: [], //天气
				markers: [],
				tripInfo: {},
				polyline: [],
				startPoint: {
					latitude: 26.56045894387685, //纬度
					longitude: 106.68005128661751, //经度
					name: '',
					address: ''
				},
				endPoint: {},
				myAmapFunT: null,
				distance: 0, //距离
				duration: 0, //时间
				flag: 10,
				btnList: [{
						name: '推荐',
						value: 10
					},
					{
						name: '躲避拥堵',
						value: 4
					},
					{
						name: '距离短',
						value: 2
					},
				]


			}
		},
		filters: {
			fmtEndAddr(val) {
				if (val === null || val === '' || val === undefined) {
					return '未知地址';
				}
				return val;
			},
		},

		onLoad() {
			this.getnav();
			this.myAmapFunT = new amapFile.AMapWX({
				key: 'b7195dea907bf8147038308c93c6d08a'
			})
			this.getCurrentLocation();






		},
		methods: {
			//获取天气
			getWeather() {
				var that = this;
				uni.request({
					url: 'https://v2.api-m.com/api/weather?city=' + this.mycity,
					method: 'GET',
					success: (res) => {
						console.log(res);
						this.Weather = res.data.data.data
					}
				})
			},
			cancel() {

				this.polyline = [];
			},

			getnav() {
				var that = this;
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/fujin/get',
					method: 'GET',
					success: (res) => {
						console.log(res);
						this.nav = res.data.data
					}
				})
			},
			Mapfull() {
				this.mapfull = !this.mapfull;
				if (this.mapfull) {
					uni.hideTabBar()
				}
			},
			// 步行导航
			gobyfoot(origin, destination) {
				uni.request({
					url: `https://restapi.amap.com/v3/direction/walking?origin=${origin}&destination=${destination}&key=eba7030793d179e8fc9f01b39ba1c141`,
					success: (res) => {
						console.log(res);
					}
				})
			},
			// 附近的 风景名胜
			arroudme(longitude, latitude) {
				uni.request({
					url: `https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${longitude},${latitude}&radius=70000&types=110202&offset=30`,
					success: (res) => {
						console.log(res);
						this.view = res.data.pois
						uni.setStorage({
							key: 'view',
							data: res.data.pois
						})
					}
				})
			},
			tapmap(e) {
				console.log(e);
			},
			//获取当前定位
			getCurrentLocation() {
				let that = this
				uni.getLocation({
					type: 'gcj02',
					success: function(res) {
						// console.log('当前：' , res);
						// console.log('当前位置的经度：' + res.longitude);
						// console.log('当前位置的纬度：' + res.latitude);
						that.startPoint.longitude = res.longitude;
						that.startPoint.latitude = res.latitude;
						that.longitude = res.longitude;
						that.latitude = res.latitude;
						that.getAddress(that.startPoint.longitude + ',' + that.startPoint.latitude)
						that.arroudme(res.longitude, res.latitude);
					}
				});

			},
			// 解析地址
			getAddress(loc) {
				var that = this;
				var myAmapFun = this.myAmapFunT
				if (loc !== null && loc !== '' && loc !== undefined) {
					myAmapFun.getRegeo({
						iconPath: 'http://img.wisdomtaxi.com/amap_icon.png',
						width: '37.5rpx',
						height: '37.5rpx',
						location: loc,
						success: function(data) { //成功回调
							console.log('地址解析', data)
							that.startPoint.name = data[0].name
							that.startPoint.address = data[0].desc
							that.mycity = data[0].regeocodeData.addressComponent.city
							that.district = data[0].regeocodeData.addressComponent.district
							that.initMap()
							that.getWeather();
						},
						fail: function(info) { //失败回调
							console.log(info)
						},
					});
				}

			},
			//初始化地图数据
			initMap() {
				this.markers.push({
					id: 1,
					latitude: this.startPoint.latitude, //纬度
					longitude: this.startPoint.longitude, //经度

					rotate: 0, // 旋转度数
					width: 30, //宽
					height: 30, //高
					title: this.startPoint.name, //标注点名
					// alpha: 0.5, //透明度
					joinCluster: true,
					customCallout: {
						anchorY: 0,
						anchorX: 0,
						display: "ALWAYS",
					},
				}, )

			},
			/**
			 *@author ZY
			 *@date 2023/1/9
			 *@Description:选择位置
			 *@param {Object} opt https://uniapp.dcloud.net.cn/api/location/location.html
			 *
			 opt : {
			  latitude	Number	否	目标地纬度
			  longitude	Number	否	目标地经度
			 }
			 */
			openChooseLocation(opt, location) {
				let that = this
				if (location) {
					console.log(location);
					let start = that.startPoint.longitude + ',' + that.startPoint.latitude
					let end = location
					//每次选取位置完成后都会默认 10 策略
					that.flag = 10
					//生成规划路线
					that.getPlanningRoute(start, end, 10)
				} else {
					uni.chooseLocation({
						latitude: opt?.latitude || that.startPoint.latitude,
						longitude: opt?.longitude || that.startPoint.longitude,
						success: function(res) {
							// console.log(res)
							// console.log('位置名称：' + res.name);
							// console.log('详细地址：' + res.address);
							// console.log('纬度：' + res.latitude);
							// console.log('经度：' + res.longitude);
							if (!res.name) {
								return uni.showToast({
									title: '请重新选择位置',
									icon: 'none'
								});
							}
							//设置终点
							that.endPoint = {
								longitude: res.longitude,
								latitude: res.latitude,
								name: res.name,
								address: res.address
							}
							//设置终点标记
							that.markers[1] = {
								id: 2,
								latitude: res.latitude, //纬度
								longitude: res.longitude, //经度

								rotate: 0, // 旋转度数
								width: 30, //宽
								height: 30, //高
								title: res.name, //标注点名
								// alpha: 0.5, //透明度
								joinCluster: true,
								customCallout: {
									anchorY: 0,
									anchorX: 0,
									display: "ALWAYS"
								},
							}

							let start = that.startPoint.longitude + ',' + that.startPoint.latitude
							let end = res.longitude + ',' + res.latitude
							//每次选取位置完成后都会默认 10 策略
							that.flag = 10
							//生成规划路线
							that.getPlanningRoute(start, end, 10)
						},
						fail: function(info) { //失败回调
							console.log('调取失败')
							console.log(info)
						},

					})
				}

			},
			openChooseLocation2(location) {
				let that = this
				if (location) {
					console.log(location);
					let start = that.startPoint.longitude + ',' + that.startPoint.latitude
					let end = location
					//每次选取位置完成后都会默认 10 策略
					that.flag = 10
					//生成规划路线
					that.getPlanningRoute(start, end, 10)
				} else {
					uni.chooseLocation({
						latitude: opt?.latitude || that.startPoint.latitude,
						longitude: opt?.longitude || that.startPoint.longitude,
						success: function(res) {
							// console.log(res)
							// console.log('位置名称：' + res.name);
							// console.log('详细地址：' + res.address);
							// console.log('纬度：' + res.latitude);
							// console.log('经度：' + res.longitude);
							if (!res.name) {
								return uni.showToast({
									title: '请重新选择位置',
									icon: 'none'
								});
							}
							//设置终点
							that.endPoint = {
								longitude: res.longitude,
								latitude: res.latitude,
								name: res.name,
								address: res.address
							}
							//设置终点标记
							that.markers[1] = {
								id: 2,
								latitude: res.latitude, //纬度
								longitude: res.longitude, //经度

								rotate: 0, // 旋转度数
								width: 30, //宽
								height: 30, //高
								title: res.name, //标注点名
								// alpha: 0.5, //透明度
								joinCluster: true,
								customCallout: {
									anchorY: 0,
									anchorX: 0,
									display: "ALWAYS"
								},
							}

							let start = that.startPoint.longitude + ',' + that.startPoint.latitude
							let end = res.longitude + ',' + res.latitude
							//每次选取位置完成后都会默认 10 策略
							that.flag = 10
							//生成规划路线
							that.getPlanningRoute(start, end, 10)
						},
						fail: function(info) { //失败回调
							console.log('调取失败')
							console.log(info)
						},

					})
				}

			},


			// 按钮选择策略
			selectRouteType(idx) {
				this.flag = idx
				let start = this.startPoint.longitude + ',' + this.startPoint.latitude
				let end = this.endPoint.longitude + ',' + this.endPoint.latitude
				this.getPlanningRoute(start, end, idx)
			},
			/**
			 *@author ZY
			 *@date 2023/1/9
			 *@Description:生成规划路线
			 *@param {string} start 开始位置
			 *@param {string} end 结束位置
			 *@param {number} strategy 10 默认多策略 策略 https://lbs.amap.com/api/webservice/guide/api/direction#driving
			 *
			 10，返回结果会躲避拥堵，路程较短，尽量缩短时间，与高德地图的默认策略也就是不进行任何勾选一致
			 * 4，躲避拥堵，但是可能会存在绕路的情况，耗时可能较长
			 2，距离优先，仅走距离最短的路线，但是可能存在穿越小路/小区的情况
			 */
			getPlanningRoute(start, end, strategy = 10) {
				let that = this
				uni.showLoading({
					title: '加载中'
				});
				that.myAmapFunT.getDrivingRoute({
					origin: start,
					destination: end,
					strategy: strategy, //备选方案
					success: function(data) {
						// console.log('所有路径',data)
						if (data.paths && data.paths[0] && data.paths[0].steps) {
							// 默认 10 会 对返回多条路径的方案  按照时间短的
							let goodRouter = data.paths.sort((a, b) => {
								return a.duration - b.duration
							})[0]

							that.distance = (goodRouter.distance * 0.001).toFixed(2) + '公里'
							that.duration = '大约' + (goodRouter.duration / 60).toFixed(2) * 3 + '分钟'

							let steps = goodRouter.steps
							let points = []
							for (var i = 0; i < steps.length; i++) {
								var poLen = steps[i].polyline.split(';');
								for (var j = 0; j < poLen.length; j++) {
									points.push({
										longitude: parseFloat(poLen[j].split(',')[0]),
										latitude: parseFloat(poLen[j].split(',')[1])
									})
								}
							}
							that.polyline = [{
								points: points,
								color: strategy === 10 ? '#1296db' : strategy === 2 ? '#0742d9' :
									'#ee6b06',
								width: 8,
							}]
						}
						uni.hideLoading();
					},
					fail: function(info) { //失败回调
						console.log('路线规划失败')
						console.log(info)
						uni.hideLoading();
						uni.showToast({
							title: '路线规划失败',
							icon: 'error'
						});
					},
				})
			},
			// 点击标记点
			markertap(e) {
				let opt = this.markers.find(el => {
					return el.id === e.detail.markerId
				})
				this.openChooseLocation(opt)
			},

		}
	}
</script>

<style lang="scss">
	// 


	// 搜索
	.lookfor input {
		position: absolute;
		top: 8rpx;
		left: 30rpx;
		width: 360rpx
	}

	.img image {
		position: relative;
		left: -150rpx;
		margin-top: -5rpx;
		width: 60rpx;
		height: 60rpx;

	}

	.lookfor {

		position: absolute;
		top: 1080rpx;

		background-color: #fff;
		border-radius: 50rpx;
		border: darkgrey solid 1rpx;
		margin-left: 30rpx;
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
		margin-left: 580rpx;
		position: absolute;
		width: 130rpx;
		top: 8rpx;
	}

	// 全屏控制

	.Mapfullup {
		position: absolute;
		border: #bcbcbc solid 1rpx;
		width: 170rpx;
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
		top: 765rpx;
		width: 700upx;
		height: 150upx;
		display: flex;
		flex-direction: row; //设置布局方向为水平
		flex-wrap: wrap;

	}



	.content {
		display: flex;
		flex-direction: column;
		text-align: center;
		align-content: center;

		height: 1000rpx;
	}

	.back-button {
		z-index: 9;
		position: fixed;
		top: 95rpx;
		left: 30rpx;
		height: 50rpx;
		width: 50rpx;
		border-radius: 50%;
		background-color: #FFA500;
		/* box-shadow: 0 9.375rpx 28.125rpx 9.375rpx rgba(106, 66, 0, 0.2); */
	}

	.order-map {
		width: 100%;
		height: 100%;
	}

	.order-box {
		position: fixed;
		bottom: 0rpx;
		left: 0rpx;
		width: 100%;
		//height: 435rpx;
		text-align: left;
		background-color: #FFFFFF;
		border-top-right-radius: 10rpx;
		border-top-left-radius: 10rpx;
		box-sizing: border-box;
		padding: 18rpx;
		padding-bottom: 80rpx;
		box-shadow: 0 9.375rpx 28.125rpx 9.375rpx rgba(106, 66, 0, 0.2);

		.send-btn {
			margin-top: 30rpx;
			width: 100%;
			color: white;
			background-color: #ffa602;
			padding: 0 24rpx;
			font-size: 28rpx;
			height: 80rpx;
			line-height: 80rpx;
			box-sizing: border-box;
			border-radius: 12rpx;
			text-align: center;
		}

		/*box-shadow: 0 9.375rpx 28.125rpx 9.375rpx rgba(106, 66, 0, 0.2);*/
		.search-start {
			font-size: 30rpx;

			padding-left: 15rpx;
			display: flex;
			justify-content: flex-start;
			align-items: center;
			box-sizing: border-box;

			.start-name {
				width: 550rpx;
				padding-left: 10rpx;
				overflow: hidden;
				/*文本不会换行*/
				white-space: nowrap;
				/*当文本溢出包含元素时，以省略号表示超出的文本*/
				text-overflow: ellipsis;
			}

			.custom-style {
				margin-right: 10rpx;
				border-radius: 6rpx;
				border: 1rpx solid #ebedf0;
				font-size: 24rpx;
				padding: 8rpx 24rpx;

				&:last-child {
					margin-right: 0;
				}

				&.active {
					color: #FFFFFF;
					background-color: #ffa602;
					border-color: #ffa602;
				}
			}
		}

		.search-box {
			background-color: #f3f3f3;
			border-radius: 36rpx;
			height: 80rpx;
			display: flex;
			justify-content: flex-start;
			align-items: center;
			box-sizing: border-box;
			padding: 0 25rpx;

			.search-placeholder {
				font-size: 28rpx;
				color: #bbb9b9;
				padding-left: 15rpx;
			}
		}
	}

	.addH {
		height: 420rpx;
		/*+100*/
	}

	.row {
		display: flex;
		flex-direction: row;
	}

	.bot {
		margin-bottom: 10rpx;
	}

	.license {
		position: relative;
		left: 30rpx;
		height: 110rpx;
		font-weight: bold;
		font-size: 38rpx;
		line-height: 130rpx;
		letter-spacing: 1.125rpx;
		/* border: 0.01rem solid #555555; */
	}

	.time-icon {
		height: 16rpx;
		width: 16rpx;
		position: relative;
		left: 190rpx;
		top: 59rpx;
	}

	.time-text {
		height: 110rpx;
		line-height: 130rpx;
		position: relative;
		left: 200rpx;
		font-size: 30rpx;
		color: #666666;
		/* border: 0.01rem solid #555555; */
	}

	.route-icon {
		height: 12rpx;
		width: 12rpx;
		position: relative;
		left: 42rpx;
		top: 30rpx;
	}

	.route-text {
		height: 65rpx;
		width: 478rpx;
		line-height: 65rpx;
		position: relative;
		left: 50rpx;
		font-size: 30rpx;
		color: #666666;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		/* border: 0.01rem solid #555555; */
	}

	.amt-box {
		width: calc(100% - 558rpx);
		margin-left: 40rpx;
		display: flex;
		flex-direction: row;
		justify-content: flex-start;
		align-items: center;
		/* border: 1rpx solid #555555; */
	}

	.amt-icon {
		margin-top: 5rpx;
		line-height: 65rpx;
		height: 20rpx;
		width: 20rpx;
	}

	.amt {
		margin-left: 10rpx;
		line-height: 65rpx;

		/*line-height: 80rpx;*/
		font-size: 30rpx;
		color: #666666;
	}

	.todo {
		position: relative;
		height: 165rpx;
		width: 640rpx;
		margin-left: 30rpx;
		border-top: 0.375rpx solid #E9EAEC;
	}

	.todo-item {
		height: 100%;
		width: 50%;
		text-align: center;
		align-content: center;
		/* border: 0.01rem solid #555555; */
	}

	.todo-item>image {
		height: 60rpx;
		width: 60rpx;
		margin-top: 30rpx;
	}

	.todo-item>view {
		color: #3F3F3F;
		font-size: 30rpx;
		letter-spacing: 0.375rpx;
		/* border: 0.01rem solid #555555; */
	}
</style>

<style>
	/* *************************************** */
	.customCallout {
		box-sizing: border-box;
		background-color: #fff;
		border: 1px solid #ccc;
		border-radius: 30px;
		padding: 5px 10px;
	}


	.video {
		margin-top: 470rpx;
		display: flex;
		flex-wrap: wrap;
		width: 100%;
		text-align: center;
		height: 520rpx;
		margin-bottom: 0rpx;
		background: #F5F5F5;
	}

	.video-item {

		// flex: 0 0 calc(50% - 10rpx);/* 将视频容器设置为一行的一半宽度，并留出一些间距 */
		height: 550rpx;
		width: 48%;
		margin-bottom: 10rpx;
		margin-left: 10rpx;
		// margin-right: 12rpx;
		background: #ffffff;


	}

	.customCalloutContent {
		font-size: 20rpx;
		word-wrap: break-word;

	}
</style>