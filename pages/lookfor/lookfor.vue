<template>
	<view class="">
		<view class="box1">
			<view class="" style="background-color: #fff;width: 760rpx;height: 100rpx; margin-left: 0rpx;">
				<view class="lookfor" style="border: darkgrey solid 1rpx;margin-left: 25rpx;">
					
				  <view class="img" style="margin-left: 10rpx;" >
				  	
					<input type="text" @input="autoSearch"  placeholder="搜索"  v-model="value"  style="margin-left: 10rpx; ">
				  </view>
				  <navigator :url=" '/pages/lookresult/lookresult?value='+value">
					  <image src="../../static/images/搜索.png" mode="" style="height: 80rpx; width: 80rpx; margin-left: 600rpx;margin-top: -10rpx;"></image>
				  </navigator>
					
						
				</view>
			</view>
	
			
			<view class="cu-item" :class="menuArrow?'arrow':''"  style="display: flex; margin-top: 10rpx; width: 710rpx; margin-left: 20rpx; border-radius: 30rpx; background-color: #fff;height: 230rpx;" v-if="!value">
				<view class="content" style="margin-left: 20rpx;margin-top: 10rpx;">
					<!-- <text class="cuIcon-tagfill text-red  margin-right-xs"></text> -->
					<text class="text-grey" >搜索记录</text>
				</view>
				<view class="action" style="margin-top: 65rpx; margin-left: -120rpx;">
					<view class="cu-tag round bg-orange light">贵州</view>
					<view class="cu-tag round bg-olive light">北京</view>
					<view class="cu-tag round bg-blue light">南宁</view>
					<view class="cu-tag round bg-olive light">清空</view>
				</view>
			</view>
			
		</view>
		
		<view class="rement" style="background-color: #fff; width: 710rpx; margin-left: 20rpx;"  v-if="!value">
			<view class="title" style="margin-bottom: 20rpx;margin-left: 20rpx;">
					<text class="text-grey" style="margin-top: 20rpx;">热门搜索</text>
			</view>
			<view class="" style="border-bottom: darkgrey solid 1rpx; width: 705rpx; margin-left: 20rpx;" ></view>
			
			<view class="padding" >
				 <view class="avatar-container">
					 <navigator url="/pages/userdetail/userdetail">
				<view class="cu-avatar round lg margin-left"  v-for="(item,index) in avatar" :key="index" :style="[{ backgroundImage:'url(' + avatar[index] + ')' }]" >
					<!-- <view class="cu-tag badge" :class="index%2==0?'cuIcon-female bg-pink':'cuIcon-male bg-blue'">
					</view> -->
					<view class="username">
						可乐
			           </view>
				</view>
				</navigator>
				</view>
			</view>
	
		</view>
		

		<!-- 猜你喜欢 -->
		
		<view class="" style="background-color: #fff;margin-top: -20rpx;width: 710rpx; margin-left: 20rpx;border-radius: 10rpx;height: 50rpx;" v-if="!value">
			<view class="" style="margin-left: 20rpx;margin-top: 25rpx;">
				<text class="text-grey" >猜你喜欢</text>
			</view>
			
		</view>
		
		<view class="cu-list menu-avatar" v-for="(item,index) in hotcity" :key="index" style="margin-top: 0rpx;width: 710rpx;border-radius: 15rpx;margin-left: 20rpx;">
		<view class="cu-item">
			<view class="cu-avatar radius lg" style="background-image:url(https://ossweb-img.qq.com/images/lol/img/champion/Morgana.png);"></view>
				<view class="text-grey" style="display: flex;">
					<view class="text-cut" style="margin-left: -550rpx;margin-top: -20rpx;color: #6295d8;">{{item.name}}</view>
							<view class="" style="margin-top: 20rpx;margin-left: -85rpx;">
								<uni-rate :readonly="true" :value="5" :size="18" />
							</view>
			
							
				</view>
		</view>
		
		</view>
		
		
		
	
		
		
		
		
		
		<view class="guessyourloke">
			
			<view class="title" v-for="(item,index) in allArea" :key="index" v-html="item.addressHtml"   style="margin-left: 50rpx;">
				<navigator :url="'/pages/youjidetail/youjidetail?id='+item._id">
					<view class="cu-item" :class="menuArrow?'arrow':''">
						
							<text class="cuIcon-discoverfill text-orange"></text>
							<text class="text-grey">{{item.address}}</text>
						
					</view>
				
				</navigator>
				<navigator :url="'/pages/youjidetail/youjidetail?id='+item._id">
				{{item.username}}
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
				allArea:[],
				allNewArea:[],
				hotcity:[],
				Gethotcity:[],
				id:'',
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
			this.gethotcity();
			setTimeout(() => {
						this.rateValue = 3
					}, 1000)
		},
		methods:{ 
				
			
			getvalue(e){ 
				console.log(e.target.value);
				this.value = e.target.value
			},
			getsuershare(){
				uni.request({
					url:"https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getshare/getshare",
					method:"POST",
					success: (res) => {
						console.log(res);
						// this.allArea=res.data.data,
						this.allNewArea=res.data.data
				}
				
			})
			},
			gethotcity(){
				uni.request({
					url:"https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/hotcity/get",
					method:"POST",
					success: (res) => {
						console.log(res);
						// this.allArea=res.data.data,
						this.Gethotcity=res.data.data
						this.hotcity=res.data.data
				}
				
			})
			},
			//模糊搜索
			autoSearch() {
				if(this.value)
				{
					this.hotcity=[]
				}
				else{
					this.hotcity=this.Gethotcity
				}
				
			    // 清空搜索结果数组
			    this.allArea = [];
			
			    // 关键词过滤
			    const searchKeyword = this.value.toLowerCase().trim();
			    if (searchKeyword !== '') {
			        // 使用数组的 filter 方法，将过滤后的结果重新赋值给 this.allArea
			        this.allArea = this.allNewArea.filter(item =>
			            item.address.toLowerCase().includes(searchKeyword) ||
			            item.username.toLowerCase().includes(searchKeyword)
			        );
			    }
				
				 this.$forceUpdate();
				 this.changeColor(this.allArea)
			},
				changeColor(result) {
				    if (this.value) {
				        let replaceReg = new RegExp(this.value, "ig");
				        result.forEach((item, index) => {
				            result[index].addressHtml = item.address.replace(replaceReg, `<span style="color: #2C3A4F">$&</span>`);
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
		background:#F5F5F5;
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
	.shareimg image{
		 width: 220%;
		  height: 355rpx;
		  border-radius: 20rpx;
	}
		
	.cancel {
		position: absolute;
		right: -80rpx;
		top: 15rpx;
	}
	.userphoto image{
		
		position: absolute;
		top:380rpx;
		left: 20rpx;
		width: 70rpx;
		height: 70rpx;
		border-radius: 100rpx;
		margin-left:15rpx ;
		margin-top: -20rpx;
		
	}
	.avatar-container {
		margin-left: -25rpx;
		height: 130rpx;
	  width: 100%; /* 设置容器宽度为100% */
	  overflow-x: auto; /* 设置水平溢出时显示滚动条 */
	  white-space: nowrap; /* 防止换行 */
	}
	.username {
		height: 90rpx;
		color: grey;
		font-size: 28rpx;
		margin-top: 180rpx;
	}
</style>
