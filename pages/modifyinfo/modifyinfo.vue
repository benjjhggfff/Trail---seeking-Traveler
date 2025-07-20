<template>
	<view>

		<view class="cu-form-group margin-top">

			<view class="title">头像</view>


			<image :src="avatarUrl" @click="ChooseImage" mode="" style="height: 70rpx;width: 70rpx;"></image>

		</view>
		<view class="cu-form-group margin-top">
			<text>昵称</text>
			<input name="input" :value="nickName" @input="modifyname" style="color: black; text-align: center;"></input>
		</view>
		<view class="cu-form-group align-start" style="height: 130rpx;">
			<view class="title">签名</view>
			<textarea maxlength="20" :disabled="modalName!=null" @input="textareaBInput"
				style="color: black;text-align: center;"> {{getword}}</textarea>
			<image src="../../static/images/刷新.png" mode="" style="height: 50rpx;width: 50rpx;margin-top: 20rpx;"
				@click="Getnoewoed"></image>
		</view>
		<view class="cu-form-group margin-top">
			<view class="title">性别</view>
			<picker @change="PickerChange" :value="index" :range="picker" style="text-align: center;">
				<view class="picker">
					{{picker[index]}}
				</view>
			</picker>
		</view>
		<view class="cu-form-group">
			<view class="title">生日</view>
			<picker mode="date" :value="date" start="2015-09-01" end="2020-09-01" @change="DateChange">
				<view class="picker">
					{{date}}
				</view>
			</picker>
		</view>
		<view class="cu-item" :class="menuArrow?'arrow':''"
			style="display: flex; background-color: #fff; margin-top: 10rpx;height: 150rpx;">
			<view class="content">
				<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
				<text class="text-grey">标签</text>
			</view>
			<view class="" style="display: flex;">
				<view class="action" v-for="(item,index) in biaoqian" :key="index"
					style="margin-top: 30rpx; margin-left: 20rpx;">
					<view class="cu-tag round bg-orange light" v-if="index===0">{{item}}</view>
					<view class="cu-tag round bg-olive light" v-if="index===1">{{item}}</view>
					<view class="cu-tag round bg-blue light" v-if="index===2">{{item}}</view>
					<view class="cu-tag round bg-orange light" v-if="index===3">{{item}}</view>
					<view class="cu-tag round bg-olive light" v-if="index===4">{{item}}</view>

				</view>
				<view class="cu-tag round bg-olive light" @tap="showModal" data-target="DialogModal1"
					style="margin-top: 30rpx;margin-left: 20rpx;">添加</view>
			</view>

			<view class="cu-modal" :class="modalName=='DialogModal1'?'show':''">
				<view class="cu-dialog">
					<view class="cu-bar bg-white justify-end">
						<view class="content">请输入标签</view>
						<view class="action" @tap="hideModal">
							<text class="cuIcon-close text-red"></text>
						</view>
					</view>
					<view class="padding-xl">
						<input @input="getbiaoqian" type="text" />
					</view>
					<view class="cu-bar bg-white justify-end">
						<view class="action">
							<button class="cu-btn line-blue text-green" @tap="hideModal">取消</button>
							<button class="cu-btn bg-blue margin-left" @tap="add">确定</button>

						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="cu-form-group" style="margin-top: 10rpx;">
			<view class="title">地址选择</view>
			<picker mode="region" @change="RegionChange" :value="region">
				<view class="picker">
					{{region[0]}}，{{region[1]}}，{{region[2]}}
				</view>
			</picker>
		</view>

		<view class="cu-form-group margin-top">
			<view class="title">手机</view>
			<input name="input" type="tel" :value="mobile" @input="getphonumber" style="color: black; "></input>
		</view>



		<view class="denglu">
			<button @click="modifyinfo"> 保存</button>

		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {
				myword: '',
				getword: '',
				index: 0,
				picker: ['男', '女'],
				date: '2018-12-25',
				menuArrow: false,
				region: ['广东省', '广州市', '海珠区'],
				UserInfo: [],
				openid: '',
				modalName: null,
				biaoqian: [],
				newbiaoqian: '',
				mobile: '',
				avatarUrl: '',
				nickName: '',

			};

		},
		onLoad(e) {
			this.openid = e.openid
			// this.getnoewoed();
			// this.getStorage();
			this.getinfodetail()
		},
		methods: {
			getnoewoed() {
				uni.request({
					url: "https://api.nnxv.cn/api/yiyan.php",
					success: (res) => {
						console.log(res);
						this.getword = res.data.content;
						if (this.myword === "") {
							this.myword = this.getword
						}
					}
				})
			},

			getinfodetail() {
				uni.request({
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/getSingleUser?openid=' +
						this.openid,
					success: (res) => {
						console.log(res.data);
						this.UserInfo = res.data.data[0]
						this.index = res.data.data[0].gender
						this.date = res.data.data[0].date
						this.region = res.data.data[0].province
						this.getword = res.data.data[0].word
						this.biaoqian = res.data.data[0].biaoqian
						this.mobile = res.data.data[0].mobile
						this.avatarUrl = res.data.data[0].avatarUrl
						this.nickName = res.data.data[0].nickName
					}
				})
			},

			open() {
				// 通过组件定义的ref调用uni-popup方法 ,如果传入参数 ，type 属性将失效 ，仅支持 ['top','left','bottom','right','center']
				this.$refs.popup.open('top')
			},


			Getnoewoed() {
				uni.request({
					url: "https://api.nnxv.cn/api/yiyan.php",
					success: (res) => {
						console.log(res);
						this.getword = res.data.content;


						this.myword = this.getword

					}
				})
			},
			DateChange(e) {
				this.date = e.detail.value
			},
			RegionChange(e) {
				this.region = e.detail.value
			},
			textareaBInput(e) {
				console.log(e);
				this.myword = e.detail.value
			},
			PickerChange(e) {
				this.index = e.detail.value
			},
			getStorage() {
				const value = uni.getStorageSync('UserInfo');
				// console.log(value);
				this.UserInfo = value
			},

			// 头像
			ChooseImage() {
				uni.chooseImage({
					count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album','camera'], //从相册选择
					success: (res) => {

						this.avatarUrl = res.tempFilePaths[0]
					}
				});
			},
			modifyname(e) {
				this.nickName = e.detail.value
			},
			getphonumber(e) {
				this.mobile = e.detail.value
			},

			// 对话框
			showModal(e) {
				this.modalName = e.currentTarget.dataset.target
				this.newbiaoqian = ''
			},
			hideModal(e) {
				this.modalName = null
				this.newbiaoqian = ''
			},
			add() {

				this.biaoqian.push(this.newbiaoqian)
				this.hideModal()

			},
			// 添加标签
			getbiaoqian(e) {
				this.newbiaoqian = e.detail.value

			},
			// 提交
			modifyinfo() {
				uni.request({
					method: 'POST',
					url: 'https://fc-mp-edaf35b6-c97c-4883-aade-1991c67b6058.next.bspapp.com/modifyInfo',
					data: {
						avatarUrl: this.avatarUr,
						nickName: this.nickName,
						gender: this.index,
						word: this.getword,
						region: this.region,
						date: this.date,
						openid: this.openid,
						biaoqian: this.biaoqian,
						mobile: this.mobile



					},
					success: (res) => {
						console.log(res);
						this.getinfodetail()
						var pages = getCurrentPages(); // 当前页
						var prevPage = pages[pages.length - 2]; //上个页面
						uni.navigateBack({
							delta: 1,
							success() {
								// 使用 $vm 监听调用 上一页面的 list() 方法
								prevPage.$vm.getinfodetail();
							}
						})
					}
				})

			},



		}
	}
</script>

<style lang="scss">
	.view-biankuang {
		margin-left: 300rpx;
		width: 200rpx;
		height: 50rpx;
		display: flex;
		margin-top: 30rpx;
		justify-content: center;
		border-radius: 25px;
		border: 3rpx solid #6699FF;
	}

	.denglu button {
		margin-top: 100rpx;
		border-radius: 60rpx;
		height: 80rpx;
		width: 300rpx;
		background: linear-gradient(to right, #f3f0f2, rgb(198, 225, 240));
		color: #91868d;
		padding-top: 0rpx;
		/* padding-bottom: 30rpx; */

	}
</style>