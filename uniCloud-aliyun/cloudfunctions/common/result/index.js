
module.exports = {
			Userresult,
			givemsg
			// 公用模块用法请参考 https://uniapp.dcloud.io/uniCloud/cf-common
		
			
		}
class Userresult{ 
	
 constructor(errCode,errMsg,data,total){ 
		this.errCode=errCode
		this.errMsg=givemsg(errMsg)
		this.data=data
		this.total=total
			}
	

	givemsg(str){
		let msgobj={
			"success":"查询成功",
			"nosuccess":"查询失败",
			"add":"新增成功",
			"noadd":"新增失败"
		}
		return msgobj[str];
		}
		
		
