<template>
	<view>
		<view>
			<scroll-view scroll-x class=" nav text-center" style="">
				<view class="cu-item" :class="0==TabCur?'text-white cur':''" @tap="tabSelect" data-id="0">
					<text class="cuIcon-group" style="font-size: 50rpx;"></text> 进行中
				</view>
			
				<view class="cu-item" :class="2==TabCur?'text-white cur':''" @tap="tabSelect" data-id="2" style="margin-left: 180rpx;">
					<text class="cuIcon-activity" style="font-size: 50rpx;" ></text> 已结束
				</view>
			</scroll-view>
			<view class="" v-if="TabCur==0">
				<view class="" v-for="(item,index) in myActivity" :key="index" style="margin-top: 40rpx;">
					<view class="" style="height: 300rpx;" v-if="item.statu===1">
						<navigator :url="`/pages/joinactivity/joinactivity?id=${item._id}&&authorOpenid=${item.openid}`">
						<image :src="item.imgList[0]" mode="" style="width: 730rpx; height: 300rpx; margin-left: 10rpx; border-radius: 10rpx; margin-top: -20rpx;"></image>
						<cover-view class="title" style="color: #fff;font-size: 56rpx;position: relative; top: -190rpx;left: 280rpx;">
							{{item.tripcity}}
						</cover-view>
				</navigator>
				<button size="mini" style="margin-left: 550rpx;" @click="endTheActivity" :data-id="item._id">结束活动</button>
					</view>
					
				</view>
			</view>
			
			
			<!-- 结束 -->
			<view class="" v-if="TabCur==2">
			
				<view class="" v-for="(item,index) in myActivity" :key="index" style="margin-top: 40rpx;">
					<view class="" style="height: 300rpx;" v-if="item.statu==0">
						<navigator :url="`/pages/joinactivity/joinactivity?id=${item._id}&&authorOpenid=${item.openid}`">
						<image :src="item.imgList[0]" mode="" style="width: 730rpx; height: 300rpx; margin-left: 10rpx; border-radius: 10rpx; margin-top: -20rpx;"></image>
						<cover-view class="title" style="color: #fff;font-size: 56rpx;position: relative; top: -190rpx;left: 280rpx;">
							{{item.tripcity}}
						</cover-view>
				</navigator>
					</view>
					<button size="mini" style="margin-left: 550rpx;" >已结束</button>
				</view>
			</view>
			
			
		</view>
		<uni-fab ref="fab" :pattern="pattern" :content="content" :horizontal="horizontal" :vertical="vertical"
				:direction="direction" @trigger="trigger"  />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				TabCur: 0,
				allactvity:[],
				openid:'',
				myActivity:[],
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
			};
		},
		onLoad(e) {
			
			this.openid=e.openid
			this.getmyactivity()
		},
		methods: {
				tabSelect(e) {
					this.TabCur = e.currentTarget.dataset.id;
					console.log(	this.TabCur);
					this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
				},
				trigger(e) {
								console.log(e)
								this.content[e.index].active = !e.item.active
								 if(e.index===0){ 
									 uni.navigateTo({
									 	url: `/pages/addactivity/addactivity?type=1`
									 })
								 }
							
							},
			//我的活动
			getmyactivity(){ 
				    // console.log(value);
				   uni.request({
				   	url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getMyactivity?openid='+this.openid,
					success: (res) => {
						console.log(res);
						this.myActivity=res.data.data;
					}
					
				   })
			},
			//结束活动id
			endTheActivity(e){ 
				var id=e.currentTarget.dataset.id
				console.log(id);
			uni.request({
				url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/endTheactivity?openid='+this.openid+'&&activityid='+id,
				success: (res) => {
					console.log(res);
					this.myActivity=res.data.data.data;
					console.log(this.myActivity);
				}
			})
			}
			}
		
	}
</script>

<style lang="scss">
.cur{ 
	color: lightsteelblue;
	margin-left: 60rpx;
}
</style>
