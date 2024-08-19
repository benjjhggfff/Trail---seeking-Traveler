<template>
	<view>


		<!-- 内容展示区 -->
		<view class="" v-for="(item, index) in article || []" :key='index'>
			<swiper class="screen-swiper" :class="dotStyle?'square-dot':'round-dot'" :indicator-dots="true"
				:circular="true" :autoplay="true" interval="5000" duration="500"
				style="width: 760rpx; height: 1000rpx; margin-left: 0rpx; ">
				<swiper-item v-for="(itemimg,index1) in item.avatar" :key="index1">
					<image :src="itemimg" style="width:750rpx ;height: 1000rpx;"></image>

				</swiper-item>
			</swiper>
			<!-- 作者区 -->
			<view class=" " style="background-color: #fff; height: 100rpx;">
				<view class="" style="display: flex;">
					<img :src="author[0].avatarUrl" class="avatar" alt="Avatar"
						style="margin-top: 20rpx;margin-left: 20rpx;">
					<div class="username" style="margin-left: 10rpx;margin-top: 35rpx;">{{author[0].nickName}}</div>
					<view class="" @click="Collect" style="margin-left: 340rpx;margin-top: 20rpx;">
						<uni-icons :type="islike ? 'star-filled' : 'star'" color="#ffbb4c"
							size="34"></uni-icons>{{item.like.length}}
					</view>

				</view>
			</view>

			<!-- 内容区 -->
			<view class="" style="margin-left: 0rpx;background-color: #fff;border-radius: 15rpx;">
				<view class="title" style="font-size: 36rpx;font-weight: 700rpx; color: black;margin-left: 20rpx;">
					{{item.title}}
				</view>
				<view class="" style="line-height: 60rpx;margin-left: 20rpx;">
					{{item.content}}
				</view>


			</view>


			<!-- 评论区 -->
			<view class="" style="margin-top:3rpx; background-color: #fff;;">
				<view class="" style="margin-left: 20rpx;">
					共{{item.comment.length}}条评论
				</view>
				<!-- 内容 -->
				<view class="cu-list menu-avatar" v-for="(itemcomment,index1) in item.comment " :key="index1"
					style="margin-top: 15rpx;width: 720rpx;margin-bottom: 30rpx;">
					<view v-for="(iteminfo,indexinfo) in UserInfo || []" :key="indexinfo">
						<!-- 判断 -->
						<view v-if="itemcomment.comment.openid===iteminfo.openid">
							<!-- 长按点击事件 -->

							<view class="cu-item" style="display: flex;margin-top: 20rpx; ">
								<view class="" style="margin-left: 20rpx;">
									<view class="cu-avatar round lg"
										:style="[{ backgroundImage:'url(' + iteminfo.avatarUrl+ ')' }]">

									</view>
								</view>

								<view class="content" style="width: 100%;">
									<view class="text-black" style="margin-top: -110rpx;">
										<view class="text-cut"
											style="margin-left: 20rpx; color: gray;font-size: 25rpx;">
											{{iteminfo.nickName}}
										</view>

									</view>

									<view class="" style="display: flex;margin-top: 15rpx;width: 100%;">
										<view class="" @click="reply" @touchstart="Touchstart" @touchend="Touchend"
											:data-id="item._id" :data-commentID="itemcomment._id"
											style="width: 200rpx; margin-left: 15rpx;height: auto;">
											{{itemcomment.comment.comment}}
										</view>
										<view class=""
											style="color: gainsboro;font-size: 20rpx;margin-left: 0rpx;width: 120rpx;">
											{{itemcomment.comment.time}}
										</view>
										<view class=""
											style="color: gray;margin-left: 0rpx;font-size: 20rpx;width: 80rpx;">
											回复
										</view>
										<view class="" style="width: 100rpx;margin-left: 30rpx;">
											<image src="/static/images/点赞.png" mode=""
												style="width: 50rpx;height: 50rpx;margin-left: 0rpx;margin-top: -15rpx;">
											</image>
										</view>
									</view>


								</view>
							</view>

						</view>


					</view>
				</view>
			</view>

			<view class="" style="height: 100rpx;">

			</view>



			<view class="emoji-picker" v-if="Showemoj" style="height: 400rpx;">


				<view v-for="(emoji, index) in emojiList[curr] || []" :key="index" @click="selectEmoji(emoji)"
					v-if="Showemoj">
					{{ emoji }}
				</view>



			</view>
		</view>

		<!-- 输入评论 -->
		<view class="cu-bar foot input" :style="[{bottom:InputBottom+'px'}]">
			<view class="" style="height: 60rpx;width: 700rpx; margin-left: 20rpx;display: flex;">
				<view class="" style="width: 650rpx;border: darkgrey solid 1rpx ; border-radius: 20rpx;">
					<input class="solid-bottom" :adjust-position="false" :focus="false" maxlength="300"
						cursor-spacing="10" confirm-type="send" @confirm="deliverComment" :value="content"
						placeholder="分享你的观点~" style="margin-top: -6rpx;"></input>
				</view>

				<view class="">
					<text class="cuIcon-emojifill text-grey" @click="showemoji"
						style="font-size: 60rpx; margin-left: 20rpx;"></text>

				</view>


			</view>

			<view class="" style="margin-left: -300rpx;">

			</view>



		</view>

	</view>


</template>

<script>
	import getdateTime from '../../common/getdateTime.js'

	// import emoKeyboard from '@/components/emoKeyboard.vue';
	export default {
		data() {
			return {
				cardCur: 0,
				id: '',
				Showemoj: false,
				article: [],
				author: [],
				userInfo: [],
				UserInfo: [],
				content: '',
				openid: '',
				nowTime: '',
				InputBottom: 0,
				chunkSize: 38,
				data: [],
				curr: 0,
				startX: '', //表情左右滑
				islongPress: false,
				timer: null,
				islike: false

			};

		},
		onLoad(e) {
			this.id = e.id
			this.getArticlie()
			this.getallUserInfo()

			this.getData();
			this.getStorageopenid()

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
		methods: {
			getStorageopenid() {
				const value = uni.getStorageSync('openid');

				this.openid = value
				this.IsCollect()

			},
			getArticlie() {
				var that = this;
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getGuideDetail?_id=' +
						this.id,
					success: (res) => {
						if (res.data && res.data.data) {
							that.article = res.data.data;

							this.getAuthor();
						} else {
							console.error('No data received or data is undefined:', res.data);
							// 这里可以添加一些错误处理逻辑，比如提示用户
						}
					},
					fail: (err) => {
						console.error('Request failed:', err);
						// 这里可以添加一些错误处理逻辑，比如重试请求或提示用户
					}
				});
			},
			//获取所有的评论用户信息
			getallUserInfo() {
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/allGiveCommentuser',
					data: {
						id: this.id
					},
					success: (res) => {
						console.log(res);
						this.UserInfo = res.data.data.users
					}
				})
			},
			//获取作者的信息
			getAuthor() {
				if (this.article && this.article.length > 0 && this.article[0].openid) {
					uni.request({
						url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getSingleUser?openid=' +
							this.article[0].openid,
						success: (ress) => {
							console.log(ress);
							this.author = ress.data.data;
						},
						fail: (error) => {
							console.error('Failed to fetch author data:', error);
							// 这里可以添加错误处理逻辑，比如提示用户
						}
					});
				} else {
					console.error('Invalid article data:', this.article);
					// 这里可以添加错误处理逻辑，比如提示用户文章数据无效或未加载
				}
			},
			// 收藏


			Collect() {
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/giveAlike',
					data: {
						id: this.id,
						like: {
							openid: this.openid,
							comment: this.content,
							time: this.nowTime
						}
					},
					success: (res) => {
						this.getArticlie()
						this.IsCollect()
					}
				})

			},



			// 判断是否收藏
			IsCollect() {
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/judgeActivityCollect',
					data: {
						openid: this.openid,
						id: this.id,
					},
					success: (res) => {
						console.log(res.data);
						if (res.data.length) {
							this.islike = true
						} else {
							this.islike = false
						}
					}
				})

			},
			//评论

			deliverComment(e) {
				var timeStr = getdateTime.dateTimeStr('y-m-d, h:i:s'); // 确保这个函数返回有效的日期字符串
				if (!timeStr) {
					console.error('Failed to get date time string');
					return;
				}
				this.nowTime = timeStr.split(',')[0];
				console.log(this.nowTime);

				if (!e.detail || !e.detail.value) {
					console.error('Comment content is missing');
					return;
				}
				this.content = e.detail.value;
				console.log(e);

				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/addcomment',
					data: {
						id: this.id,
						comment: {
							openid: this.openid,
							comment: this.content,
							time: this.nowTime
						}
					},
					success: (res) => {
						console.log(res.data.data[0]);
						this.content = ''; // 清空输入框


						this.article = res.data.data;
						this.comment = res.data.data.comment

						this.Showemoj = false;
					},
					fail: (err) => {
						console.error('Failed to deliver comment:', err);
						// 这里可以添加错误处理逻辑，比如提示用户
					}
				});
			},
			// 回复评论
			reply() {
				console.log('reply');
			},
			// 删除评论//长按事件
			longpress(commentID, id) {
				var commentID = commentID
				var id = id
				console.log(id);
				console.log(commentID);
				this.islongPress = true;
				console.log('长按事件');
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/delectComment',
					data: {
						id: id,
						commentId: commentID
					},
					success: (res) => {
						console.log(res);
						this.article = res.data.data
						uni.showToast({
							icon: 'none',
							title: '删除成功',

						})
					}
				})

			},

			Touchstart(e) {
				var commentID = e.currentTarget.dataset.commentid
				var id = e.currentTarget.dataset.id
				console.log(e);
				this.timer = setTimeout(() => {
					this.longpress(commentID, id)
				}, 2000)
			},
			Touchend() {
				clearTimeout(this.timer);
				setTimeout(() => {
					this.islongPress = false
				}, 2000)
			},



			// 表情包相关
			lastpage() {
				if (this.curr > 0)
					this.curr--;
			},
			showemoji() {

				this.Showemoj = !this.Showemoj
			},
			change(emoji) {
				this.content += emoji
			},
			delMsg() { //删除	
				if (!this.content) return
				const lastTwoChars = this.content.slice(-2);
				if (this.isEmoji(lastTwoChars)) {
					this.content = this.content.substring(0, this.content.length - 2);
				} else {
					this.content = this.content.substring(0, this.content.length - 1);
				}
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

			InputFocus(e) {
				this.InputBottom = e.detail.height
			},
			InputBlur(e) {
				this.InputBottom = 0
			},
			selectEmoji(emoji) {
				this.content += emoji; // 在消息中添加选中的表情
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


		}
	}
</script>

<style lang="scss">
	page {
		background-color: #fff;
	}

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
		padding: 0 20px;
		/* 左右内边距，根据实际情况调整 */
		z-index: 1000;
		/* 确保导航栏在页面元素之上 */
	}

	.content {
		margin-top: 60px;
		/* 设置内容距离顶部的距离，确保内容不被导航栏遮挡 */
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

	.comment {
		height: 100rpx;
		position: fixed;
		top: 0rpx;
		left: 0;
		z-index: 0;
		/* 确保导航栏在页面元素之上 */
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
		height: 4rpx;
		margin-bottom: 10px;
	}
</style>