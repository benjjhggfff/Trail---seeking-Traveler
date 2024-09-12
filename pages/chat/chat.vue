<template>
	<view>
		<scroll-view scroll-y="true" @scroll="handleScroll" ref="scrollView">
			<view class="cu-chat" v-for="(item,index) in recore" :key="index">
				<view class="cu-item self" v-if="item.openid===openidB">
					<view class=" main">
						<view class="" v-if="tapindex===index" style="margin-right: 10rpx;">
							{{translateconyent}}

						</view>
						<view class="content shadow" style="background-color: azure;" @click="translate"
							:data-content="item.content" :data-index="index">

							<view class="">
								<text>{{item.content}}</text>
							</view>



						</view>

					</view>

					<view class="cu-avatar radius" :style="[{ backgroundImage:'url(' + avatarUrlB + ')' }]">
					</view>

					<view class="date">{{item.time}}</view>
				</view>
				<view class="cu-item" v-if="item.openid!=openidB">
					<view class="" style="">
						<image :src="avatarUrl" mode="" class="cu-avatar radius">
						</image>
					</view>
					<view class="main">
						<view class=" main">
							<view class="" v-if="tapindex===index" style="margin-left: 10rpx;">
								{{translateconyent}}

							</view>
							<view class="content shadow" style="background-color: azure;" @click="translate"
								:data-content="item.content" :data-index="index">

								<view class="">
									<text>{{item.content}}</text>
								</view>



							</view>

						</view>
						<view class="date">{{item.time}}</view>
					</view>
					<view class="date "> </view>
				</view>

			</view>
		</scroll-view>
		<!-- <view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]"> -->


		<view :class="!Showemoj?'fixed-input':'fixed-input2'">

			<input v-model="message" @input="InputFocus"
				style="margin-left: 20rpx;margin-top: 10rpx;border: 1rpx gray solid; border-radius: 20rpx;width: 70%;height: 4vh;"></input>
			<text class="cuIcon-emojifill text-grey" @click="showemoji"
				style="font-size: 60rpx;margin-left: 8rpx;margin-top: 4rpx;"></text>
			<button @click="chat" class="cu-btn bg-azure shadow" style="margin-left: 0rpx; width: 120rpx;">发送</button>
		</view>




		<text>\n</text>

		<view class="emoji-picker">
			<image src="../../static/images/308上一页、后退、返回-线性圆框.png" mode="" v-if="Showemoj" @click="lastpage"
				style="width: 50rpx;height: 50rpx;margin-left: 30rpx;margin-top: 40rpx;"></image>
			<view v-for="(emoji, index) in emojiList[curr]" :key="index" @click="selectEmoji(emoji)" v-if="Showemoj">
				{{ emoji }}
			</view>

			<image src="../../static/images/下一页.png" mode="" @click="nextpage" @touchstart="toustart"
				@touchmove="touchMove" v-if="Showemoj"
				style="width: 50rpx;height: 50rpx;margin-left: 30rpx;margin-top: 10rpx;"></image>
		</view>


		<!-- </view> -->

	</view>
</template>

<script>
	import emoKeyboard from '@/components/emoKeyboard.vue';
	import getdateTime from '../../common/getdateTime.js'
	export default {
		components: {
			emoKeyboard
		},
		data() {
			return {
				Showemoj: false,
				InputBottom: 0,
				chunkSize: 38,
				data: [],
				curr: 0,
				message: '', // 用户输入的消息
				startX: '', //表情左右滑
				content: '',
				translateconyent: '',
				tapindex: '',
				openidB: '',
				openidA: '',
				recore: [],
				nowTime: '',
				avatarUrl: '',
				avatarUrlB: ''
			};
		},
		computed: {
			emojiList() { //二维数组 每页58个
				let result = [];
				for (let i = 0; i < this.data.length; i += this.chunkSize) {
					let chunk = this.data.slice(i, i + this.chunkSize);
					result.push(chunk);
				}
				return result;
			},
		},
		onLoad(e) {
			this.openidA = e.openid
			if (!e.openid) {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
			this.avatarUrl = e.avatarUrl
			this.getData();

			uni.setNavigationBarTitle({
				title: e.nickName
			})
			const value = uni.getStorageSync('openid');

			this.openidB = value
			this.getinfodetail()

			this.fetchNewMessages(); // 初始获取聊天记录
			this.intervalId = setInterval(() => {
				this.fetchNewMessages();
			}, 9000); // 每5秒刷新一次聊天记录
			this.scrollToBottom()

		},
		onUnload() {
			clearInterval(this.intervalId);
		},
		onHide() {
			clearInterval(this.intervalId);
		},

		methods: {
			getallchat() {

				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getallchatWiithfriend?openidA=' +
						this.openidA + '&&openidB=' + this.openidB,
					success: (res) => {
						this.recore = res.data.data[0].recore
					}

				})
			},
			fetchNewMessages() {
				this.getallchat();
			},

			getinfodetail() {

				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getSingleUser?openid=' +
						this.openidB,
					success: (res) => {

						this.avatarUrlB = res.data.data[0].avatarUrl

					}
				})
			},
			InputBlur(e) {
				this.InputBottom = 0
			},
			InputFocus(e) {
				this.InputBottom = e.detail.height
				console.log(e.detail.value);
				this.content = e.detail.value

			},
			selectEmoji(emoji) {
				this.message += emoji; // 在消息中添加选中的表情
			},
			toustart(event) {
				console.log(e);
				this.startX = e.touches[0].clientX;
			},
			touchMove(event) {
				// 计算滑动距离
				const currentX = event.touches[0].clientX;
				this.deltaX = currentX - this.startX;
			},
			nextpage() {
				console.log(this.emojiList.length - 1);
				if (this.curr < this.emojiList.length - 1) {
					this.curr++;
				} else {
					uni.showToast({
						title: "没有更多啦~",
						icon: 'none'
					})
				}
			},


			lastpage() {
				if (this.curr > 0)
					this.curr--;
			},
			showemoji() {

				this.Showemoj = !this.Showemoj
			},
			change(emoji) {
				this.msg += emoji
			},
			delMsg() { //删除	
				if (!this.msg) return
				const lastTwoChars = this.msg.slice(-2);
				if (this.isEmoji(lastTwoChars)) {
					this.msg = this.msg.substring(0, this.msg.length - 2);
				} else {
					this.msg = this.msg.substring(0, this.msg.length - 1);
				}
			},
			// 翻译
			translate(e) {

				console.log(e);
				this.tapindex = e.target.dataset.index


				uni.request({
					url: 'https://api.oioweb.cn/api/txt/QQFanyi?sourceText=' + e.currentTarget.dataset.content,
					success: (res) => {
						console.log(res);
						if (this.translateconyent === res.data.result.targetText) {
							this.translateconyent = '';
						} else {
							this.translateconyent = res.data.result.targetText
						}



					}
				})

			},



			getData() { //表情可以去这里复制https://geekerline.com/emoji/
				this.data = [
					"😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰",
					"😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🤩", "🥳", "😏",
					"😒", "😞", "😔", "😟", "😕", "🙁", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡",
					"🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶",
					"😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮", "😲", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢",
					"🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠",
					"👽", "👾", "🤖", "🎃", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾"
				];
			},
			isEmoji(str) {
				// 匹配表情的正则表达式
				const regExp = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
				return regExp.test(str);
			},


			chat() {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				this.nowTime = timeStr.split(',')[0];
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/chatFirend',
					data: {
						openidA: this.openidA,
						openidB: this.openidB,
						time: this.nowTime,
						content: this.message

					},
					success: (res) => {
						console.log(res);
						this.recore = res.data.data[0].recore
						this.message = ''
					}
				})
			},
			scrollToBottom() {
				this.$nextTick(function() {
					setTimeout(() => {
						uni.pageScrollTo({
							scrollTop: 99999,
							duration: 0
						})
					}, 500) // 要加点延迟, 不然有可能不生效
				});
			}
		},



	}
</script>

<style>
	page {
		padding-bottom: 100upx;
	}

	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.fixed-input {
		display: flex;
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		padding: 10px;
		z-index: 999;
		background-color: #fff;
	}

	.fixed-input2 {

		display: flex;
		position: fixed;
		bottom: 420rpx;
		left: 0;
		width: 100%;
		padding: 10px;
		z-index: 999;
		background-color: #fff;

	}

	textarea {
		width: 460rpx;
		height: 38px;
		border: 1px solid #ccc;
		padding: 10px;
		margin-left: 20rpx;
		border-radius: 20rpx;
		margin-bottom: 20px;
	}

	.emoji-picker {

		display: flex;
		margin-top: 20rpx;
		margin-left: 0rpx;
		bottom: 100px;
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;

		z-index: 1000;
		background-color: #fff;
		flex-wrap: wrap;
	}

	.emoji-picker>view {

		font-size: 24px;
		cursor: pointer;
		margin-left: 25rpx;

		margin-bottom: 10px;
	}
</style>