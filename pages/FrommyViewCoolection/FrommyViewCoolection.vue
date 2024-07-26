<template>
	<view>
		

        <view class="" v-for="(item,index) in view" :key="index">
			<view class="" v-if="id==item.id">
				<swiper class="screen-swiper" :class="dotStyle?'square-dot':'round-dot'" :indicator-dots="true" :circular="true"
					 :autoplay="true" interval="5000" duration="500"       style="width: 760rpx; height: 900rpx; margin-left: 0rpx; ">
						<swiper-item v-for="(itemimg,index1) in item.photos" :key="index1" >
							<image :src="itemimg.url"  style="width:750rpx ;height: 900rpx;"></image>
							
						</swiper-item>
					</swiper>
					
					<!-- 内容区 -->
					<view class="" style="margin-left: 0rpx;background-color: #fff;border-radius: 15rpx;">
						<view class="title" style="font-size: 40rpx;font-weight: 700rpx; color: black;margin-top: 10rpx;margin-left: 20rpx;">
						{{item.name}}
						</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
							{{item.type}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
							景区：{{item.biz_ext.level}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
							开放时间：{{item.biz_ext.open_time}}
					</view>
					<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
							景区电话：{{item.tel}}
					</view>
						<view class="" style="line-height: 60rpx;margin-left: 20rpx;font-size: 32rpx">
								详细地址：{{item.cityname}}&nbsp;{{item.adname}}&nbsp;{{item.address}}
						</view>
						
					</view>
					
				
					<view class="" style="background-color: #fff;height: 300rpx;">
						<view class="" style="display: flex;">
							<image :src="UserInfo.avatarUrl" mode="" style="width: 100rpx;height: 100rpx;border-radius: 100rpx;margin-left: 20rpx;"></image>
							<view class="" style="font-size: 32rpx;margin-top: 30rpx;margin-left: 30rpx;">
								离我的距离
							</view>
							<view class="" style="font-size: 32rpx;margin-top: 30rpx;margin-left: 30rpx;" v-if="distance">
								{{distance}} 公里
							</view>
							<view class="" v-if="!distance">
								<button @click="getDistance" :data-location="item.location" style=" width: 110rpx;margin-left: 270rpx;height: 60rpx;text-align: center;margin-top: 20rpx;background-color: lightsteelblue; font-size: 28rpx;color: #fff;">获取</button>
							</view>
						</view>
					</view>
					
				<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]">
				
					
					<button class="" @click="makeSign" :data-position="item.name" :data-pname="item.pname" :data-cityname="item.cityname"  :data-img="item.photos[0].url"  style="background-color:#fff;width: 362rpx;" >打卡 &nbsp;{{makeSignnNUM}}</button>
						<button class="" @click="collecton" :data-item="item"  style="background-color:#fff ;width: 362rpx;"   >收藏 &nbsp;{{collectionNUM}}</button>
				</view>
			
			</view>
        	
        </view>
		
	
		
		
	</view>
	
	
</template>

<script>
	import getdateTime from '../../common/getdateTime.js'
	export default {
		data() {
			return {
				cardCur: 0,
				view:[],
				id:'',
				longitude:'',
				latitude:'',
				UserInfo:[],
				distance:'',
				openid:'',
				nowTime: '',
				viewlocation:'',
				distance2:'',
				collectionNUM:'',
				makeSignnNUM:''
			};
		},
		onLoad(e) {
			this.id=e.id,
			this.longitude=e.longitude,
			this.latitude=e.latitude,
			this.viewlocation=e.location
			this.getStorageView()
			this.getStorage()
			this.getStorageopenid()
			this.getcollextionnum()
		
		},
		methods:{ 
			getStorageView(){
				 const value =uni.getStorageSync('view');
				 // console.log(value);
				 this.view=value
				 console.log(value[0].photos);
				 this.swiperList=value[0].photos
			},
			getStorage(){
				 const value =uni.getStorageSync('UserInfo');
				 // console.log(value);
				 this.UserInfo=value
			},
			getStorageopenid(){
				 const value =uni.getStorageSync('openid');
				 // console.log(value);
				 this.openid=value
			},
			//计算离我的距离
			
	       getDistance(e) {
			   
		    var location = e.currentTarget.dataset.location; 
			console.log(location);
			// 假设 location 是一个包含 longitude 和 latitude 属性的对象
		    var coords = location.split(',');
		    var longitude = coords[0]; // 经度
		    var latitude = coords[1]; // 纬度
		    // 构建请求的 URL，使用传入的 location 坐标作为终点坐标
		    var url = 'https://api.pearktrue.cn/api/map/distance.php?' +
		        'start_lon='+this.longitude + // 起点经度，这里保持不变
		        '&start_lat='+this.latitude + // 起点纬度，这里保持不变
		        '&end_lon=' + longitude + // 终点经度，使用传入的 location 坐标
		        '&end_lat=' + latitude; // 终点纬度，使用传入的 location 坐标
		
		    // 使用 uni.request 发送请求
		    uni.request({
		        url: url,
		      success: (res) => {
		      	console.log(res);
				var coords1 = res.data.data.distance.split('.')
				this.distance=coords1[0]
				console.log(this.distance);
		      }
		    });
		},
	
		//打卡
		makeSign(e){ 
			
			var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // y:年 m:月 d:日 h:时 i:分 s:秒 中间的分割符号可更改
			this.nowTime = timeStr.split(',')[0];
			console.log(this.nowTime );
			console.log(e);
			var position=e.currentTarget.dataset.position
			var img=e.currentTarget.dataset.img
			var pname=e.currentTarget.dataset.pname
			var cityname=e.currentTarget.dataset.cityname
			console.log(cityname);
			
			var coords = this.viewlocation.split(',');
			var longitude = coords[0]; // 经度
			var latitude = coords[1]; // 纬度
			// 构建请求的 URL，使用传入的 location 坐标作为终点坐标
			var url = 'https://api.pearktrue.cn/api/map/distance.php?' +
			    'start_lon='+this.longitude + // 起点经度，这里保持不变
			    '&start_lat='+this.latitude + // 起点纬度，这里保持不变
			    '&end_lon=' + longitude + // 终点经度，使用传入的 location 坐标
			    '&end_lat=' + latitude; // 终点纬度，使用传入的 location 坐标
					
			// 使用 uni.request 发送请求
			uni.request({
			    url: url,
			  success: (res) => {
			  	console.log(res);
				var coords1 = res.data.data.distance.split('.')
				var distance2=coords1[0]
				console.log(this.distance);
				if(distance2>2){
					uni.request({
						method:'POST',
						url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/MakeSign',
						data:{
							openid:this.openid,
							viewid:this.id,
							img:img,
							position:position,
							content:'嘿嘿又发现好玩的地儿~我在'+pname+cityname+'~~',
							time:this.nowTime,
						},
						success: (res) => {
							
							 var that=this
							console.log(res.data);
							if(res.data==='你已经打过卡啦~~')
							{
								uni.showToast({
									icon:'none',
									title:'你已经打过卡啦'
								})
							}
							else{
								uni.showToast({
									icon:'none',
									title:'打卡成功！'
								})
								
								that.getcollextionnum()
							}
							
						}
					})
				}
				else
				{
					uni.showToast({
						icon:'none',
						title:'景区外无法打卡~'
					})
				}
				
			  }
			});
			
			
		},
		// 收藏
		collecton(e){ 
			console.log(e);
			var item=e.currentTarget.dataset.item
			uni.request({
				method:'POST',
				url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/collectionOfview',
				data:{
					openid: this.openid,
					viewid: this.id,
					item:item
				},
				success: (res) => {
					console.log(res);
					this.collectionNUM=res.data.data
				}
			
			})
			},
		getcollextionnum(){ 
			uni.request({
				method:'POST',
				url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getviewSignAndcollection',
				data:{
					viewid:this.id
				},
				success: (res) => {
					console.log(res);
					this.collectionNUM=res.data.data.Allcollect
					this.makeSignnNUM=res.data.data.makeSign
				}
			})
		}
	
		
		
		}
	}
</script>

<style lang="scss">

  .fixed-nav {
    position: fixed;
    top: 0rpx;
    left: 0;
    width: 100%;
    height: 80px; 
    background-color: #ffffff;
    border-bottom: 1px solid #eaeaea;
    display: flex;
    align-items: center;
    padding: 0 20px; /* 左右内边距，根据实际情况调整 */
    z-index: 1000; /* 确保导航栏在页面元素之上 */
  }
  
  .content {
    margin-top: 60px; /* 设置内容距离顶部的距离，确保内容不被导航栏遮挡 */
  }
  
  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 10px;
  }
  
  .username {
    font-size: 16px;
    font-weight: bold;
  }
.comment{ height: 100rpx;
	position: fixed;
	top: 0rpx;
	left: 0;
	z-index: 0; /* 确保导航栏在页面元素之上 */
}
</style>
