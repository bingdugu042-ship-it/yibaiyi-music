import { getDB } from '@/utils/cloud'

/**
 * 提交咨询
 */
export async function submitConsultation(data) {
  const db = getDB()
  if (!db) return { code: -1, message: '数据库未连接' }

  const { teacher_id, user_id, student_name, phone, instrument, note } = data

  if (!teacher_id || !student_name || !phone) {
    return { code: -1, message: '请填写必要信息' }
  }

  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return { code: -1, message: '手机号格式不正确' }
  }

  try {
    const now = db.serverDate()
    const res = await db.collection('consultations').add({
      data: {
        teacher_id,
        user_id: user_id || '',
        student_name,
        phone,
        instrument: instrument || '',
        note: note || '',
        status: 'pending',
        follow_note: '',
        created_at: now,
        updated_at: now
      }
    })
    return { code: 0, data: { _id: res._id }, message: '提交成功' }
  } catch (err) {
    console.error('[API] 提交咨询失败:', err)
    return { code: -1, message: err.message }
  }
}

/**
 * 获取我的咨询列表
 */
export async function getMyConsultations(openid) {
  const db = getDB()
  if (!db) return { code: -1, message: '数据库未连接' }

  try {
    const res = await db.collection('consultations')
      .where({ user_id: openid })
      .orderBy('created_at', 'desc')
      .get()

    // 关联老师信息
    const list = await Promise.all(res.data.map(async (c) => {
      let teacherName = ''
      try {
        const t = await db.collection('teachers').doc(c.teacher_id).get()
        teacherName = t.data?.name || ''
      } catch (e) { /* ignore */ }
      return { ...c, teacherName }
    }))

    return { code: 0, data: { list, total: list.length } }
  } catch (err) {
    console.error('[API] 获取咨询列表失败:', err)
    return { code: -1, message: err.message }
  }
}
