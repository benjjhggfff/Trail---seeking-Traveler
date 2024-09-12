<template>
	<view>

		<view class="title">
			<view class="cu-form-group " style="border-radius: 15rpx;">
				<textarea maxlength="-1" :disabled="modalName!=null" @input="cityInput" placeholder="出游城市"></textarea>
			</view>
		</view>
		<view class="title">
			<view class="cu-form-group " style="border-radius: 15rpx;margin-top: 20rpx;">
				<textarea maxlength="-1" :disabled="modalName!=null" @input="roadInput" placeholder="输入活动路线"></textarea>
			</view>
			<view class="cu-bar bg-white">
				<view class="action">
					图片上传
				</view>
				<view class="action">
					{{imgList.length}}/5
				</view>
			</view>
			<view class="cu-form-group">
				<view class="grid col-4 grid-square flex-sub">
					<view class="bg-img" v-for="(item,index) in imgList" :key="index" @tap="ViewImage"
						:data-url="imgList[index]">
						<image :src="imgList[index]" mode="aspectFill"></image>
						<view class="cu-tag bg-red" @tap.stop="DelImg" :data-index="index">
							<text class='cuIcon-close'></text>
						</view>
					</view>
					<view class="solids" @tap="ChooseImage" v-if="imgList.length<5">
						<text class='cuIcon-cameraadd'></text>
					</view>
				</view>
			</view>

			<view class="cu-form-group">
				<view class="title">截止时间</view>
				<picker mode="date" :value="delinetime" start="2024-01-01" @change="delineChange">
					<view class="picker">
						{{delinetime}}
					</view>
				</picker>
			</view>
			<view class="cu-form-group">
				<view class="title">出游时间</view>
				<picker mode="date" :value="starttime" start="2024-01-01" @change="startChange">
					<view class="picker">
						{{starttime}}
					</view>
				</picker>
			</view>
			<view class="cu-form-group">
				<view class="title">结束时间</view>
				<picker mode="date" :value="endtime" start="2024-01-01" @change="endChange">
					<view class="picker">
						{{endtime}}
					</view>
				</picker>
			</view>

			<view class="cu-form-group">
				<view class="title">人数上限</view>
				<input name="input" @input="peopleinput"></input>
			</view>
			<view class="cu-form-group">
				<view class="title">人均花销</view>
				<input name="input" @input="peoplemoneyinput"></input>
			</view>
			<view class="cu-form-group">

				<input placeholder="发起人姓名" name="input" @input="mynameinput"></input>
			</view>
			<view class="cu-form-group">
				<view class="cu-form-group">
					<view class="title">电话</view>
					<input name="input" @input="myphone"></input>
				</view>



			</view>

		</view>
		<view class="" style="height: 160rpx;">
			<button @click="deliverAcitivity"
				style="background-color:#D4E6F1 ; width: 450rpx;margin-top: 20rpx;margin-bottom: 20rpx;">提&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;交</button>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {

				date: '2024-07-01',
				modalName: null,
				textareaAValue: '',
				textareaBValue: '',
				openid: '',
				tripcity: '',
				roadlist: '',
				imgList: [],
				delinetime: '2024-07-01',
				starttime: '2024-07-01',
				endtime: '2024-07-01',
				peoplemoney: '',
				allpeople: '',
				authorname: '',
				Myphone: '',
				allActivity: [],
				id: ''





			};
		},
		onLoad(e) {
			if (e.type == 1) {
				uni.setNavigationBarTitle({
					title: '活动发布'
				});
			} else {
				uni.setNavigationBarTitle({
					title: '活动修改'
				});
			}
			this.getStorageopenid()
			this.id = e._id
			if (this.id) {
				this.showdetail()
			}
		},
		methods: {
			getStorageopenid() {
				const value = uni.getStorageSync('openid');
				console.log(value);
				this.openid = value
			},
			ChooseImage() {
				uni.chooseImage({
					count: 5, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album'], //从相册选择
					success: (res) => {
						if (this.imgList.length != 0) {
							this.imgList = this.imgList.concat(res.tempFilePaths)
						} else {
							this.imgList = res.tempFilePaths
						}
					}
				});
			},
			ViewImage(e) {
				uni.previewImage({
					urls: this.imgList,
					current: e.currentTarget.dataset.url
				});
			},
			DelImg(e) {

				this.imgList.splice(e.currentTarget.dataset.index, 1)



			},
			DateChange(e) {
				this.date = e.detail.value
			},

			cityInput(e) {
				this.tripcity = e.detail.value
			},
			roadInput(e) {
				this.roadlist = e.detail.value
			},
			delineChange(e) {
				this.delinetime = e.detail.value
			},
			startChange(e) {
				this.starttime = e.detail.value
			},
			endChange(e) {
				this.endtime = e.detail.value
			},
			peopleinput(e) {
				this.allpeople = e.detail.value
			},
			peoplemoneyinput(e) {
				this.peoplemoney = e.detail.value
			},

			myphone(e) {
				this.Myphone = e.detail.value
			},
			mynameinput(e) {
				this.authorname = e.detail.value
			},
			// 查

			showdetail() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/edit1?type=4&&_id=' +
						this.id,
					success: (res) => {
						console.log(res);
						// this.tripcity=res.data.
						// this.roadlist,
						// this.imgList,
						// this.delinetime,
						// this.starttime,
						// this.endtime,
						// this.peoplemoney,
						// this.allpeople,
						// this.authorname,
						// this.Myphone,
					}
				})

			},

			deliverAcitivity() {
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/addactivity',
					data: {
						openid: this.openid,
						tripcity: this.tripcity,
						roadlist: this.roadlist,
						imgList: this.imgList,
						delinetime: this.delinetime,
						starttime: this.starttime,
						endtime: this.endtime,
						peoplemoney: this.peoplemoney,
						allpeople: this.allpeople,
						authorname: this.authorname,
						authorphone: this.Myphone,
						statu: 1
					},
					success: (res) => {
						console.log(res);
						this.allActivity = res.data;

						uni.navigateTo({
							url: '/pages/activity/activity?allActivity=' + this.allActivity
						})
					}
				})
			}


		}
	}
</script>

<style lang="scss">
	page {}
</style>