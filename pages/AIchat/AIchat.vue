<template>
	<view>
		<view class="cu-chat" v-for="(item,index) in recore" :key="index">
			<view class="cu-item self" v-if="item.name!='小图灵'">
				<view class=" main">
					<view class="content shadow" style="background-color: azure;">
						<text>{{item.content}}</text>
					</view>
				</view>
				<view class="cu-avatar radius" :style="[{ backgroundImage:'url(' + avatarUrl + ')' }]">
				</view>
				<view class="date">{{item.time}}</view>
			</view>
			<view class="cu-item" v-if="item.name==='小图灵'">
				<view class="" style="">
					<image src=" ../../static/images/机器人.png" mode="" class="cu-avatar radius">
					</image>
				</view>
				<view class="main">
					<view class="content shadow">

						<text v-if="item.content.data">{{item.content.data}}</text>
						<text v-if="!item.content.data">{{item.content}}</text>

					</view>
				</view>
				<view class="date "> </view>
			</view>

		</view>

		<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]">
			<view class="action">
				<text class="cuIcon-sound text-grey"></text>
			</view>
			<input class="solid-bottom" :adjust-position="false" :focus="false" maxlength="300" cursor-spacing="10"
				@input="InputFocus" @blur="InputBlur" :value="content"></input>
			<view class="action">
				<text class="cuIcon-emojifill text-grey"></text>
			</view>
			<button class="cu-btn  shadow" style="background-color:azure ;" @click="delivery">发送</button>
		</view>

	</view>
</template>

<script>
	import getdateTime from '../../common/getdateTime.js'

	export default {
		data() {
			return {
				InputBottom: 0,
				nickName: '',
				avatarUrl: '',
				openid: '',
				content: '',
				content2: '',
				recore: [],
				nowTime: ''

			};
		},
		onLoad(e) {

			this.openid = e.openid
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			this.avatarUrl = e.avatarUrl
			this.nickName = e.nickName
			this.getallRecore()
			this.addRecord()
		},
		methods: {
			InputFocus(e) {
				this.InputBottom = e.detail.height
				console.log(e.detail.value);
				this.content = e.detail.value

			},
			delivery() {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				this.nowTime = timeStr.split(',')[0];
				console.log(this.nowTime);
				uni.request({
					method: "POST",
					url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/chatAI",
					data: {
						name: this.nickName,
						content: this.content,
						time: this.nowTime,
						openid: this.openid

					},
					success: (res) => {
						console.log(res);
						this.recore = res.data.data[0].recore
						this.getreply();
					}
				})


			},
			getreply() {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				this.nowTime = timeStr.split(',')[0];
				console.log(this.nowTime);



				uni.request({
					url: 'https://v2.api-m.com/api/turing?msg=' + encodeURIComponent(this.content),
					success: (res) => {
						console.log(res);
						this.content1 = res.data
						uni.request({
							method: "POST",
							url: "https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/chatAI",
							data: {
								name: "小图灵",
								content: this.content1,
								time: this.nowTime,
								openid: this.openid
							},
							success: (res1) => {
								console.log(res1);
								console.log(res);
								this.recore = res1.data.data[0].recore
								this.content = ''




							}
						})
					}
				})
			},
			InputBlur(e) {
				this.InputBottom = 0
			},


			getallRecore() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallChatAI?openid=' +
						this.openid,
					success: (res) => {
						// console.log(res.data.data[0].recore);
						this.recore = res.data.data[0].recore
					}
				})
			},
			addRecord() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/createRecoreAI?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
					}
				})
			}



		}
	}
</script>

<style>
	page {
		padding-bottom: 100upx;
	}
</style>