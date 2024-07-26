<template>
	<view>
		<view class="" v-if="src===''">
			<camera device-position="back" flash="off" @error="error" resolution:high  style="width: 750rpx;height: 100vh;align-items: center;">
				<cover-image  @click="takePhoto" src="../../static/images/点击拍照.png" style="width: 150rpx;height: 150rpx;margin-top: 1140rpx;margin-left: 300rpx;" ></cover-image>
				
			</camera>
		</view>
		
		
      <view class="" v-if="src" >
      	<image mode="widthFix" :src="src" style="width: 780rpx;height: 100vh;align-items: center;">
			
				
			
		</image>
		<view class="" style="margin-top: -190rpx; display: flex;">
			<image src="../../static/images/保存.png" mode="" style="width: 100rpx;height: 100rpx;margin-top: -730rpxrpx;margin-left: 16%;"></image>
			<image src="../../static/images/不保存.png" mode="" style="width: 100rpx;height: 100rpx;margin-top: -730rpxrpx;margin-left: 36%;"></image>
		</view>
		
      </view>
   
       
        
    </view>
</template>


<script>
export default {
    data() {
        return {
            src:""
        }
    },
    methods: {
         takePhoto() {
            const ctx = uni.createCameraContext();
            ctx.takePhoto({
                quality: 'high',
                success: (res) => {
                    this.src = res.tempImagePath
					console.log( this.src);
                }
            });
        },
        error(e) {
            console.log(e.detail);
        }
    }
}

</script>

<style lang="scss">

</style>
