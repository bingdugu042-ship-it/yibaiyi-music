const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { action, code } = event

  // 获取用户 openid
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID

  if (!openid) {
    return { code: -1, message: '获取用户身份失败' }
  }

  try {
    switch (action) {
      case 'login': {
        // 查询用户是否存在
        const userRes = await db.collection('users')
          .where({ openid })
          .limit(1)
          .get()

        let isNew = false

        if (userRes.data.length === 0) {
          // 新用户，创建记录
          isNew = true
          const now = db.serverDate()
          await db.collection('users').add({
            data: {
              openid,
              phone: '',
              role: 'student',
              nickName: '',
              avatarUrl: '',
              created_at: now,
              updated_at: now
            }
          })
        }

        return {
          code: 0,
          data: {
            openid,
            isNew
          },
          message: isNew ? '注册成功' : '登录成功'
        }
      }

      case 'getUserInfo': {
        const userRes = await db.collection('users')
          .where({ openid })
          .limit(1)
          .get()

        if (userRes.data.length === 0) {
          return { code: -1, message: '用户不存在' }
        }

        return {
          code: 0,
          data: userRes.data[0]
        }
      }

      case 'updateUserInfo': {
        const { data } = event

        if (!data) {
          return { code: -1, message: '缺少更新数据' }
        }

        const allowedFields = ['nickName', 'avatarUrl', 'phone']
        const updateData = {}
        for (const field of allowedFields) {
          if (data[field] !== undefined) {
            updateData[field] = data[field]
          }
        }
        updateData.updated_at = db.serverDate()

        const userRes = await db.collection('users')
          .where({ openid })
          .limit(1)
          .get()

        if (userRes.data.length === 0) {
          return { code: -1, message: '用户不存在' }
        }

        await db.collection('users')
          .where({ openid })
          .update({ data: updateData })

        return { code: 0, message: '更新成功' }
      }

      default:
        return { code: -1, message: '未知操作' }
    }
  } catch (err) {
    console.error('uni-auth error:', err)
    return { code: -1, message: err.message || '服务器错误' }
  }
}
