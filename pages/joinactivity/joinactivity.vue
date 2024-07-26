<template>
	<view>
		

 



				
					<scroll-view scroll-y class="DrawerPage" :class="modalName=='viewModal'?'show':''">
						 
								 
						
						  <view class="">
							<image :src="imglist[0]" mode="" style="margin-top: 10rpx;width: 720rpx;border-radius: 20rpx;margin-left: 15rpx;"></image>
						   </view>
						
							<view class="" style="display: flex; flex-wrap: wrap; margin-left: 30rpx;width: 700rpx;height: 200rpx;">
								<view class=""   v-for="(imgSrc, index) in imglist.slice(1)" :key="index" style="width: 50%;height: 100%;margin-top: 16rpx;">
									<view class="" style="margin-left: 0rpx; margin-top: 0rpx; width: calc(96% - 0rpx);height: 100%;margin-top: -20rpx;">
									    <image :src="imgSrc" mode="" style="width: 100%; height: 100%; border-radius: 15rpx;margin-top: 30rpx;"></image>
									</view>
								</view>
							<view  style="margin-top: 40rpx; display: flex;">
							  <img :src="author.avatarUrl" class="avatar" alt="Avatar">
							  <div class="username" style="margin-left: 20rpx;margin-top: 10rpx;">{{author.nickName}}</div>
							
							</view>
							</view>
							
														
							
								<view class="" style="margin-top: 350rpx;display: flex;margin-left: 30rpx;">
									 <view class="delineTime">
									 	截止时间
									 </view>
									<view class="cu-tag round bg-blue light" style="margin-left: 10rpx;font-size: 30rpx;">{{activity.delinetime}}</view>
									 	
									
									 	
									  </view>
									<view class="" style="margin-top: 20rpx;display: flex;margin-top: 30rpx;margin-left: 30rpx;">
									<view class="delineTime">
										招募人数
									</view>
									 <view class="cu-tag round bg-blue  light" style="margin-left: 10rpx;font-size: 30rpx;">{{activity.allpeople}}</view>
									 </view>
									 <view class="" style="margin-top: 20rpx;display: flex;margin-top: 20rpx;margin-left: 30rpx;">
									 <view class="delineTime">
									 	出游时间
									 </view>
									  <view class="cu-tag round bg-blue  light" style="margin-left: 10rpx;font-size: 30rpx;">{{activity.starttime}}-{{activity.endtime}}</view>
									  </view>
									  <view class="" style="margin-top: 20rpx;display: flex;margin-top: 20rpx;margin-left: 30rpx;">
									  <view class="delineTime" style="margin-top: 5rpx;">
									  	人均花销约
									  </view>
									   <view class="cu-tag round bg-blue  light" style="margin-left: 10rpx;font-size: 30rpx;">{{activity.peoplemoney}}</view>
									   </view>
								<view class="" style="margin-top: 20rpx;display: flex;margin-top: 60rpx;margin-left: 30rpx;">
								    <view class="delineTime" style="width: 120rpx;">
								        出游路线
								    </view>
								    <view class="cu-tag round bg-blue  light" style="margin-left: 10rpx; word-wrap: break-word; white-space: pre-wrap;width: 520rpx;margin-top: 10rpx;font-size: 30rpx;">
								       {{activity.roadlist}}
								    </view>
								</view>
								<!-- 已报名 -->
									<view class="" style="margin-top: 80rpx;display: flex;margin-top: 60rpx;margin-left: 30rpx;height: 240rpx;">
									<view class="delineTime" style="margin-top: 40rpx;">
										已报名
									</view>
									 <view class="" v-for="(item,index) in joinpeople" :key="index">
									 	<image :src="item.avatarUrl" mode="" style="height: 70rpx;width: 70rpx;border-radius: 100rpx;margin-left: 20rpx;margin-top: 30rpx"></image>
									 </view>
									 </view>
						
							
						
						
								<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]">
								
									
									<button class="" style="background-color:#fff;width: 362rpx;" @tap="showModal" data-target="viewModal"  >我要报名&nbsp;{{joinpeople.length}}</button>
										<button class="" @click="collection" style="background-color:#fff ;width: 362rpx;"   >收藏&nbsp;{{collectionlength}}</button>
								</view>
						
						
					</scroll-view>			
					
					
					
			
			
			<view class="DrawerClose" :class="modalName=='viewModal'?'show':''" @tap="hideModal">
				<text class="cuIcon-pullright"></text>
			</view>
			<scroll-view scroll-y class="DrawerWindow" :class="modalName=='viewModal'?'show':''">
				<view class="cu-list menu card-menu margin-top-xl margin-bottom-xl shadow-lg">
					<view class="cu-item ">
						<view class="content">
							
							<view class="">
								<image src="../../static/images/OIP-C (1).jpg" mode="" style="width: 500rpx;border-radius: 20rpx;height: 200rpx;margin-top: -70rpx;"></image>
							</view>
							
							<view class="" style="display: flex;margin-top: 50rpx;">
								<view class="" style="width: 30rpx; height: 30rpx;border-radius: 100rpx;background-color:#a1ccff; margin-left: 0rpx;margin-top: 8rpx;">
	
								</view>
								<view class=""  style="margin-left: 8rpx;">
									姓名：
								</view>
								<input type="text" @input="nameinput"/>
							</view>
							<view class="" style="display: flex;margin-top: 30rpx;">
								<view class="" style="width: 30rpx; height: 30rpx;border-radius: 100rpx;background-color:#a1ccff; margin-left: 0rpx;margin-top: 8rpx;">
									
								</view>
								<view class=""  @input="phonenumberinput" style="margin-left: 8rpx;">
									电话：
								</view>
								<input type="text" />
							</view>
							<view class="" style="display: flex;margin-top: 30rpx;">
								<view class="" style="width: 30rpx; height: 30rpx;border-radius: 100rpx;background-color:#a1ccff; margin-left: 0rpx;margin-top: 8rpx;">
									
								</view>
								<view class="" @input="sexinput" style="margin-left: 8rpx;">
									性别：
								</view>
								<input type="text" />
							</view>
							
						
						</view>
						
						 
						
					</view>
					    <button type="default" @click="regiest" style="border-radius: 15rpx; ">提交</button>
				</view>
			</scroll-view>
				
				</view>
			
		
		
		

		
		

	
	
</template>

<script>
	

	
	export default {
		
		

		data() {
			return {
		modalName:null,
		authorOpenid:'',
		id:'',
		activity:[],
		author:[],
		imglist:[],
		openid:'',
		phonenumber:'',
		name:'',
		sex:'',
		joinpeople:[],
		collectionlength:0
		
			};
		},
		onLoad(e){ 
			this.authorOpenid=e.authorOpenid,
			this.id=e.id,
			this.getjioner()
			this.getArticle()
			this.getStorageopenid()
			
		},
		methods: {
			getStorageopenid(){
				 const value =uni.getStorageSync('openid');
				 console.log(value);
				 this.openid=value
			},
			showModal(e) {
				this.modalName = e.currentTarget.dataset.target
			},
			hideModal(e) {
				this.modalName = null
			},
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			phonenumberinput(e){ 
				this.phonenumber=e.detail.value
			},
			nameinput(e){
				this.name=e.detail.value
			},
			sexinput(e){
				this.sex=e.detail.value
			},
			
			//
			// 获取参与人
			getjioner(){ 
				uni.request({
					url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getjoiner?activityid='+this.id,
					success: (res) => {
						this.joinpeople=res.data.data
					}
				})
			},
			//获取文章想去
			getArticle(){ 
				uni.request({
					url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/GetActivitydetail?id='+this.id+'&&openid='+this.authorOpenid,
					success: (res) => {
						console.log(res);
						this.activity=res.data.data.activityDetail
						this.author=res.data.data.author,
						this.imglist=res.data.data.activityDetail.imgList
					}
				})
			},
			//活动报名
			
			regiest(){ 
				if(this.openid===this.authorOpenid)
				{
					uni.showModal({
						title:"发起者自动报名噢~",
						success: (res) => {
							if(res.confirm){
								return 0;
							}
							else if(res.cancel){ 
								return 0;
							}
						}
						
					})
				}
				if(joinpeople.length>=activity.allpeople)
				{
					uni.showModal({
						title:"报满啦~",
						success: (res) => {
							if(res.confirm){
								return 0;
							}
							else if(res.cancel){ 
								return 0;
							}
						}
						
					})
				}
				else{
					uni.request({
						method:'POST',
						url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/joinactivity',
						data:{
							activityid:this.id,
							authoropenid: this.authoropenid,
							openid: this.openid,
							name: this.name,
							phonenumber: this.phonenumber,
							sex: this.sex,
						},
						success: (res) => {
							console.log(res);
							this.joinpeople=res.data.data.users
							
							uni.showToast({
								title:"报名成功！"
							})
						}
					})
				}
			
			},
			//活动收藏
			collection(){ 
				uni.request({
					method:'POST',
					url:'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/collectAcitivity',
					data:{ 
						activityid:this.id,
						authoropenid: this.authoropenid,
						openid: this.openid,
					},
					success: (res) => {
						
						this.collectionlength=res.data.data.article.data[0].collect
					}
				})
			}
		},
		
	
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
.view-biankuang{
		width: 700rpx;
		height: 50rpx;
		display: flex;
		margin-top: 30rpx;
		justify-content: center;
		border-radius: 25px;	
		border: 3rpx solid #6699FF;
	}

	page {
		background-image: var(--gradualBlue);
		width: 100vw;
		
	}

.DrawerPage {
		position: fixed;
		width: 100vw;
		height: 100vh;
		left: 0vw;
		background-color: #f1f1f1;
		transition: all 0.4s;
	}

	.DrawerPage.show {
		transform: scale(0.9, 0.9);
		left: 85vw;
		box-shadow: 0 0 60upx rgba(0, 0, 0, 0.2);
		transform-origin: 0;
	}

	.DrawerWindow {
		position: absolute;
		width: 85vw;
		height: 100vh;
		left: 0;
		top: 0;
		transform: scale(0.9, 0.9) translateX(-100%);
		opacity: 0;
		pointer-events: none;
		transition: all 0.4s;
		padding: 100upx 0;
	}

	.DrawerWindow.show {
		transform: scale(1, 1) translateX(0%);
		opacity: 1;
		pointer-events: all;
	}

	.DrawerClose {
		position: absolute;
		width: 40vw;
		height: 100vh;
		right: 0;
		top: 0;
		color: transparent;
		padding-bottom: 30upx;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.01), rgba(0, 0, 0, 0.6));
		letter-spacing: 5px;
		font-size: 50upx;
		opacity: 0;
		pointer-events: none;
		transition: all 0.4s;
	}

	.DrawerClose.show {
		opacity: 1;
		pointer-events: all;
		width: 15vw;
		color: #fff;
	}

	.DrawerPage .cu-bar.tabbar .action button.cuIcon {
		width: 64upx;
		height: 64upx;
		line-height: 64upx;
		margin: 0;
		display: inline-block;
	}

	.DrawerPage .cu-bar.tabbar .action .cu-avatar {
		margin: 0;
	}

	.DrawerPage .nav {
		flex: 1;
	}

	.DrawerPage .nav .cu-item.cur {
		border-bottom: 0;
		position: relative;
	}

	.DrawerPage .nav .cu-item.cur::after {
		content: "";
		width: 10upx;
		height: 10upx;
		background-color: currentColor;
		position: absolute;
		bottom: 10upx;
		border-radius: 10upx;
		left: 0;
		right: 0;
		margin: auto;
	}

	.DrawerPage .cu-bar.tabbar .action {
		flex: initial;
	}
</style>
