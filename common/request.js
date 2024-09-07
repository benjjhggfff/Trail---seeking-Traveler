// BASE_URL只是请求url的前半部分
import BASE_URL from './url.js'

// token默认过期时间
var expiredTime = +new Date() + 1800 * 1000

// 不需要登录的接口
const noToken = [
	'/auth/login'
];

const request = function(options = {}) {
	options.headers = options.headers || {}
	// 判断是否需要登录
	if (!(noToken.indexOf(options.url) >= 0)) {
		// 如果不需要登录
		// 判断token是否过期，过期强制登出，不过期，正常走下一步
		var expiredTimes = uni.getStorageSync('expiresIn') || expiredTime;
		var now = +new Date()
		if (expiredTimes - now < 0) {
			// token失效，重新获取
			uni.reLaunch({
				url: '/pages/login/login',
			});
		} else {
			// token有效，不需要操作
			// 获取用户 token
			let userToken = uni.getStorageSync('Token')
			if (!userToken) {
				uni.reLaunch({
					url: '/pages/login/login',
				});
				return false;
			} else {
				// 将 token 放入请求头中
				options.headers['Authorization'] = 'Bearer ' + userToken
				options.headers = {
					'content-type': 'application/json;charset=utf-8'
				};
				return uni.request({
					url: BASE_URL + options.url,
					data: options.data,
					header: options.headers,
					method: options.method,
					success: (response) => {
						console.log(response, 'response')

						// console.log(response.data)
						const result = response.data
						if (result.code == 500) {
							uni.showToast({
								icon: 'none',
								title: result.message,
								duration: 1500
							})
						} else {
							options.success(result)
						}
					},
					complete: () => {
						console.log(BASE_URL + options.url);

					},
					fail: (error) => {
						console.log(error, 'error')

						if (error && error.response) {
							showError = error => {
								let errorMsg = ''
								switch (error.status) {
									case 400:
										errorMsg = '请求参数错误'
										break
									case 401:
										errorMsg = '未授权，请登录'
										break
									case 403:
										errorMsg = '跨域拒绝访问'
										break
									case 404:
										errorMsg = `请求地址出错: ${error.config.url}`
										break
									case 408:
										errorMsg = '请求超时'
										break
									case 500:
										errorMsg = '服务器内部错误'
										break
									case 501:
										errorMsg = '服务未实现'
										break
									case 502:
										errorMsg = '网关错误'
										break
									case 503:
										errorMsg = '服务不可用'
										break
									case 504:
										errorMsg = '网关超时'
										break
									case 505:
										errorMsg = 'HTTP版本不受支持'
										break
									default:
										errorMsg = error.msg
										break
								}

								uni.showToast({
									title: errorMsg,
									icon: 'none',
									duration: 1000,
									complete: function() {
										setTimeout(function() {
											uni.hideToast();
										}, 1000);
									}
								});
							}
							showError(error.response);
						}
					},
					timeout: 30000
				})
			}
		}
	}
	// 请求头信息


	// 如果调用接口不明确不显示 loading


}

export default request;