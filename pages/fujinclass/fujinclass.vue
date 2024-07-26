<template>
	<view>
		<view class="lookfor">
			<view class="img">
				<image src="../../static/images/搜索.png" mode=""></image>
					<input type="text"  placeholder="搜索" >
			</view>
		</view>
		<view class="" v-if="id==='661e212c09664cbba0232861'">
			<view class="row-parent" >
			            <view class="row-item "  v-for="(item,index) in nav" :key="index">
							<navigator :url="'/pages/fujinclass/fujinclass?id='+item._id+'&longitude='+longitude+'&latitude='+latitude">
							<image :src="item.img.url" mode=""></image>
							<text>{{item.classname}}</text>
							</navigator>
						</view>
		
				</view>
				<view class="" style="font-size: 36rpx;font-weight: 500; margin-left: 20rpx;margin-top: 30rpx;">
					 附近美食
				</view>
				
				
				<view class="" v-for="(item,index) in content" :key="index" style="margin-top: 0rpx;width: 710rpx;border-radius: 15rpx;margin-left: 20rpx;">
				<view class="" style="margin-top: 20rpx;display: flex; ">
					<view class=" "  >
						<image :src="item.photos[0].url" mode=""  style="width: 180rpx;height: 180rpx;border-radius: 20rpx;"></image>
					</view>
						<view class="text-grey" style="display: flex; margin-left: 50rpx;">
							<view class="text-cut" style="margin-left: 10rpx;margin-top: 30rpx;color: #6295d8;">{{item.name}}</view>
								
					
									
						</view>
				</view>
				
				</view>


			
				
		</view>
			
			<view class=""  v-if="id==='661e215cbd022087df4c37bd'" style="margin-top: 85rpx;margin-left: 10rpx;">
				<view class="" style="display: flex; flex-wrap: wrap; ">
					<view class="content" v-for="(item,index) in content" :key="index" style="width:48%;;height: 380rpx;margin-top: 20rpx;" >
						<view class=""  style=" display: flex;" >
							<image :src="item.photos[0].url" mode="" style="width:100% ;height: 400rpx; margin-left: 20rpx;border-radius: 15rpx;" ></image>
						</view>
						<view class="name" style="margin-left: 30rpx;">
							{{item.name}}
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
				id:"",
				latitude:'',
				longitude:' ',
				content:[],
				nav:[]
			};
		},
		onLoad(e) {
			this.getnav()
			console.log(e);
			this.id=e.id;
			this.longitude=e.longitude;
			this.latitude=e.latitude;
			if(this.id==='661e212c09664cbba0232861')
			{ 
				uni.request({
	
					url :`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&keywords=&types=050000&radius=1000&offset=20&page=1&extensions=all`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
			}
			else if(this.id==='661e215cbd022087df4c37bd')
			{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=10000&types=100000&offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
			}
			else if(this.id==='661e21c9a7c432936bc4ce16')
			{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=30000&types=010100 &offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
			}
			else if(this.id==='661e222b21821b6d2bc11cf6')
			{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=30000&types=010900&offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
			}
			else if(this.id==='661e231a8b0da4a4e4e954cc')
			{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=50000&types=060400&offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
				
			}
			else if(this.id==='661e24ce652341ed5eb3840a')
			{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=50000&types=090101&offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
				
			}
			else if(this.id==='661e25b18620667bb40c0270')
			{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=50000&types=200300&offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
				
			}
			else{
				uni.request({
					url:`https://restapi.amap.com/v3/place/around?key=eba7030793d179e8fc9f01b39ba1c141&location=${e.longitude},${e.latitude}&radius=50000&types=220103&offset=100`,
					success: (res) => {
						console.log(res);
						this.content=res.data.pois
						
					}
				})
			}
		},
		methods:{ 
			getnav() {
					     var that = this;
					      uni.request({
					      	url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/fujing2/get',
							method:'GET',
							success: (res) => {
								console.log(res);
								this.nav=res.data.data
							}
					      })
			},
		}
	}
</script>

<style lang="scss">

		.row-item image {
			
			margin-top: 90rpx;
			display: flex;
		   margin-left: 78rpx;
			width: 70rpx;
			height: 70rpx;
			flex-direction: column;
		}
		
		
			
		.img image {
			margin-left: 620rpx;
			margin-top: 2rpx;
			width: 60rpx;
			height:60rpx;
			
		}
		
		 .row-item {
			    
			     flex:1 1  30%;
		      text-align: center;
			   margin-top: -80rpx;
		      //每个元素宽度占比父类的三分之一
		        height: 130rpx;
		        line-height: 40rpx;
			     
				
		    }
			 
			
		  .row-parent {
			 background:#F5F5F5;
			     margin-left: 30rpx;
				  margin-top: 160rpx;
				
				
		        width: 700upx;
		        height: 250upx;
		        display: flex;
		       flex-direction: row;//设置布局方向为水平
			   flex-wrap:wrap;
			 border-radius: 15rpx;
			   
		    }
			page{ 
				
			}
			// 搜索

	
	.lookfor{ 

	position: absolute;
	top: 15rpx;
	
	border-radius: 50rpx;
	margin-left: 30rpx;
	height:56rpx;
	background-color: #fff;
	width:680rpx;
		
}
    .lookfor input { 
		position: absolute;
		top:8rpx;
	
	margin-left: 15rpx;
	width: 600rpx;
	border-radius: 15rpx;
     
		
	
	}
</style>
