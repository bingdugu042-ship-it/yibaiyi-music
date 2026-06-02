import { getDB } from '@/utils/cloud'

/**
 * 获取老师列表
 */
export async function getTeacherList(params = {}) {
  const db = getDB()
  if (!db) return { code: -1, message: '数据库未连接' }

  const { page = 1, pageSize = 10, instrument = '', keyword = '' } = params
  const skip = (page - 1) * pageSize

  try {
    let where = {
      audit_status: 'approved',
      listing_status: 'listed'
    }

    // 乐器筛选
    if (instrument) {
      where.instruments = db.RegExp({ regexp: instrument, options: 'i' })
    }

    // 关键词搜索（姓名）
    if (keyword) {
      where.name = db.RegExp({ regexp: keyword, options: 'i' })
    }

    const [listRes, countRes] = await Promise.all([
      db.collection('teachers').where(where).skip(skip).limit(pageSize).get(),
      db.collection('teachers').where(where).count()
    ])

    return {
      code: 0,
      data: {
        list: listRes.data,
        total: countRes.total,
        page,
        pageSize,
        hasMore: skip + pageSize < countRes.total
      }
    }
  } catch (err) {
    console.error('[API] 获取老师列表失败:', err)
    return { code: -1, message: err.message }
  }
}

/**
 * 获取老师详情
 */
export async function getTeacherDetail(teacherId) {
  const db = getDB()
  if (!db) return { code: -1, message: '数据库未连接' }

  try {
    const teacherRes = await db.collection('teachers').doc(teacherId).get()
    if (!teacherRes.data) return { code: -1, message: '老师不存在' }

    const teacher = teacherRes.data

    // 并行获取评价
    const evalRes = await db.collection('evaluations')
      .where({ evaluatee_id: teacher.user_id || teacher._id })
      .orderBy('created_at', 'desc')
      .limit(10)
      .get()

    // 计算平均分
    let avgRating = 0
    if (evalRes.data.length > 0) {
      avgRating = (evalRes.data.reduce((s, e) => s + (e.rating || 0), 0) / evalRes.data.length).toFixed(1)
    }

    return {
      code: 0,
      data: {
        ...teacher,
        evaluations: evalRes.data,
        avgRating: parseFloat(avgRating),
        evaluationCount: evalRes.data.length
      }
    }
  } catch (err) {
    console.error('[API] 获取老师详情失败:', err)
    return { code: -1, message: err.message }
  }
}
