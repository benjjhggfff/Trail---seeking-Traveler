<template>
	<view>
		<scroll-view :scroll-y="modalName==null" class="page" :class="modalName!=null?'show':''">


			<view v-for="(item1,index1) in showlist" :key="index1">
				<view v-for="(item2,index2) in userlist" :key="index2" class="cu-list menu-avatar">

					<view v-if="item2.openid===item1.openidA||item2.openid===item1.openidB" class="cu-item"
						:data-item="item2" @touchstart="ListTouchStart" @touchmove="ListTouchMove"
						@touchend="ListTouchEnd" @click="tochat" :class="modalName=='move-box-'+ index?'move-cur':''"
						:data-target="'move-box-' + index">

						<view class="cu-avatar round lg" :style="[{backgroundImage:'url('+item2.avatarUrl+')'}]">
						</view>
						<view class="content">
							<view class="text-grey">{{item2.nickName}}</view>
							<view class="text-gray text-sm">
								{{item1.lastmsg}}
							</view>
						</view>
						<view class="action">
							<view class="text-grey text-xs">22:20</view>
							<view class="cu-tag round bg-red sm" v-if="item1.isreadopenid===openid">
								{{item1.isreadnumber}}
							</view>
						</view>

						<view class="move">
							<view class="bg-grey">置顶</view>
							<view class="bg-red">删除</view>
						</view>

					</view>


				</view>

			</view>

		</scroll-view>
	</view>
</template>

<script>
	import {
		vShow
	} from "vue";
	export default {
		data() {
			return {
				openid: '',
				showlist: [],
				modalName: null,
				userlist: [],




				listTouchStart: 0,
				listTouchDirection: null,
			};
		},
		onLoad(e) {
			this.openid = e.openid
			this.getchatshow()
		},



		methods: {


			// ListTouch触摸开始
			ListTouchStart(e) {
				this.listTouchStart = e.touches[0].pageX
			},

			// ListTouch计算方向
			ListTouchMove(e) {
				this.listTouchDirection = e.touches[0].pageX - this.listTouchStart > 0 ? 'right' : 'left'
			},

			// ListTouch计算滚动
			ListTouchEnd(e) {
				if (this.listTouchDirection == 'left') {
					this.modalName = e.currentTarget.dataset.target
				} else {
					this.modalName = null
				}
				this.listTouchDirection = null
			},
			// 获取我的聊天页面
			getchatshow() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getchatShow?openid=' +
						this.openid,
					success: (res) => {
						console.log(res);
						this.showlist = res.data.data.show
						this.userlist = res.data.data.users
					}

				})

			},
			tochat(e) {
				let item = e.currentTarget.dataset.item
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/readThemsg?openidB=' +
						this.openid + '&&openidA=' + item.openid,
					success: (res) => {
						console.log(res);
						this.getchatshow()
					}

				})
				uni.navigateTo({
					url: '/pages/chat/chat?openid=' + item.openid + '&&nickName=' + item.nickName +
						'&&avatarUrl=' + item.avatarUrl
				})
			}


		}
	}
</script>

<style>
	.page {
		height: 100Vh;
		width: 100vw;
		background-color: #fff;
	}

	.page.show {
		overflow: hidden;
	}
</style>