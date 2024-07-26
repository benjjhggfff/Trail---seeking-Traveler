<template>
	<view>
		<view class="" style="background-color: #fff;width: 760rpx;height: 100rpx; margin-left: 0rpx;">
			<view class="lookfor" style="border: darkgrey solid 1rpx;margin-left: 25rpx;">
				
			  <view class="img" style="margin-left: 10rpx;" >
			  	
				<input type="text" @input="autoSearch"  placeholder="搜索"  v-model="value"  style="margin-left: 10rpx; ">
			  </view>
			  <navigator :url=" '/pages/lookresult/lookresult?value='+value">
				  <image src="../../static/images/搜索.png" mode="" style="height: 80rpx; width: 80rpx; margin-left: 600rpx;"></image>
			  </navigator>
				
					
			</view>
		</view>
		<!-- 内容 -->
		<view class="" style="display: flex;margin-top: 30epx;">
			<view class="" style="width: 30rpx; height: 30rpx;border-radius: 100rpx;background-color:#a1ccff; margin-left: 10rpx;">
				
			</view>
			<view class="" style="margin-left: 10rpx;">
			活动进行中	
			</view>
				<uni-fab ref="fab" :pattern="pattern" :content="content" :horizontal="horizontal" :vertical="vertical"
						:direction="direction" @trigger="trigger"  />
			<!-- <image src="../../static/images/添加活动.png" mode="" style="height: 70rpx; width: 70rpx;margin-left:470rpx;" ></image> -->
		</view>

	
		<view class="" v-for="(item,index) in allactvity" :key="index" style="margin-top: 40rpx;">
			<view class="" style="height: 300rpx;" v-if="item.statu==1">
				<navigator :url="`/pages/joinactivity/joinactivity?id=${item._id}&&authorOpenid=${item.openid}`">
				<image :src="item.imgList[0]" mode="" style="width: 730rpx; height: 300rpx; margin-left: 10rpx; border-radius: 10rpx; margin-top: -20rpx;"></image>
				<cover-view class="title" style="color: #fff;font-size: 56rpx;position: relative; top: -190rpx;left: 280rpx;">
					{{item.tripcity}}
				</cover-view>
		</navigator>
			</view>
			
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: 'uni-fab',
								directionStr: '垂直',
								horizontal: 'left',
								vertical: 'bottom',
								direction: 'horizontal',
								pattern: {
									color: '#7A7E83',
									backgroundColor: '#fff',
									selectedColor: '#a1ccff',
									buttonColor: '#a1ccff',
									iconColor: '#fff'
								},
								is_color_type: false,
								content: [{
										iconPath: '/static/images/发布活动.png',
										selectedIconPath: '/static/images/发布活动.png',
										text: '发布',
										active: false
									},
									{
										iconPath: '/static/images/我的111.png',
										selectedIconPath: '/static/images/我的111.png',
										text: '我的活动',
										active: false
									},
									{
										iconPath: '/static/images/查询.png',
										selectedIconPath: '/static/images/查询.png',
										text: '报名查询',
										active: false
									}
								]
							,
				TabCur: 0,
				scrollLeft: 0,
				Tab:[{
					classname:"进行中"
				},
				
				{
					classname:"已结束"
				}
				
				],
				allactvity:[]
			};
			
		},
		onLoad() {
			this.getacitivity()
		},
		methods:{ 
			trigger(e) {
							console.log(e)
							this.content[e.index].active = !e.item.active
							 if(e.index===0){ 
								 uni.navigateTo({
								 	url: `/pages/addactivity/addactivity?type=1`
								 })
							 }
						
						},
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			
			getacitivity(){ 
				uni.request({
					url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/actvity/get',
					success: (res) => {
						console.log(res);
						this.allactvity=res.data.data
						
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	page{ 
		background: #fff;
	}
	.lookfor{ 

	position: absolute;
	top: 15rpx;
      
	background-color: #fff;
	border-radius: 50rpx;
	margin-left: 30rpx;
	height:60rpx;
	width:600rpx;
		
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
	

</style>
