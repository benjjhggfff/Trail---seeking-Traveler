<template>
	<view>
		<view class="" style="background-color:#F5F5F5 ; width: 700rpx; height: 190rpx; border-radius: 20rpx; margin-left: 30rpx;   ">
			<view class="title" style="font-size: 37rpx; font-weight: 500;margin-top: rpx; margin-left: 10rpx; color: black;">
				提示
			</view>
			<view class="" style="color: gray; font-size: 30rpx;">
				绑定手机号，可用于登录，或绑定第三方账号使用快捷登陆
			</view>
		</view>
		
		<view class="title" style="background-color:#F5F5F5 ; width: 700rpx; height: 390rpx; border-radius: 20rpx; margin-left: 30rpx; margin-top: 20rpx;  ">
			<view class="title" style="font-size: 37rpx; font-weight: 500;margin-top: rpx; margin-left: 10rpx; color: black;">
				登录信息
			</view>
			<view class="" style="display: flex;margin-top: 40rpx;" >
				<image src="/static/images/电话.png"  style="height: 50rpx;width: 50rpx;margin-left: 10rpx;margin-top: 20rpx;"mode=""></image>
				<view class="" style="margin-left: 20rpx;">
				<view class="" style="font-size: 34rpx; font-weight: 540; color: black;">
					密保手机	
				</view>	
				<view class="" style="color: gray; ">
					已绑定手机
				</view>
				</view>
				<view class="" style="margin-left: 400rpx;margin-top: 30rpx;">
				  修改	
				</view>
			</view>
			
			<view class="" style="display: flex; margin-top: 60rpx;">
				<image src="/static/images/保护.png" mode="" style="height: 45rpx;width: 50rpx; margin-left: 10rpx; margin-top: 20rpx;"></image>
				<view class="" style="margin-left: 25rpx;">
				<view class="" style="font-size: 34rpx; font-weight: 540; color: black;">
					账号密码
				</view>	
				<view class="" style="color: gray; ">
					为保证账户安全请定期修改
				</view>
				</view>
				<view class="" style="margin-left: 210rpx;margin-top: 40rpx;">
				  修改	
				</view>
			</view>
		</view>
		
		
		<view class="" style="background-color:#F5F5F5 ; width: 700rpx; height: 190rpx; border-radius: 20rpx; margin-left: 30rpx; margin-top: 30rpx;  ">
			<view class="title" style="font-size: 37rpx; font-weight: 500;margin-top: 20rpx; margin-left: 10rpx; color: black;">
				第三方账号绑定
			</view>
		
		<view class="" style="display: flex; margin-top: 60rpx;">
			<image src="/static/images/微信.png" mode="" style="height: 65rpx;width: 65rpx; margin-left: 10rpx; margin-top: -10rpx;"></image>
			<view class="" style="margin-left: 25rpx;">
			<view class="" style="font-size: 34rpx; font-weight: 540; color: black;">
			微信
			</view>	
			
			</view>
			<view class="" style="margin-left: 425rpx;margin-top: 0rpx; margin-top: 6rpx;">
			  未绑定
			</view>
		</view>
		</view>
		
		<view class="" style="background-color:#F5F5F5 ; width: 700rpx; height: 190rpx; border-radius: 20rpx; margin-left: 30rpx; margin-top: 30rpx;  ">
			<view class="title" style="font-size: 37rpx; font-weight: 500;margin-top: rpx; margin-left: 10rpx; color: black;">
				其他
			</view>
			<view class="" style="display: flex;margin-top: 40rpx;" >
				<!-- <image src="/static/images/电话.png"  style="height: 50rpx;width: 50rpx;margin-left: 10rpx;margin-top: 20rpx;"mode=""></image> -->
				<view class="" style="margin-left: 20rpx;">
				<view class="" style="font-size: 34rpx; font-weight: 540; color: black;">
					注销账号
				</view>	
				<view class="" style="color: gray; ">
					注销后无法恢复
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
				
			};
		}
	}
</script>

<style lang="scss">

</style>
