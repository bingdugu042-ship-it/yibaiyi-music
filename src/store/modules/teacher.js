import { defineStore } from 'pinia'
import { getTeacherList } from '@/api/teacher'

export const useTeacherStore = defineStore('teacher', {
  state: () => ({
    list: [],
    total: 0,
    page: 1,
    pageSize: 10,
    hasMore: true,
    loading: false,
    instrument: '',
    keyword: ''
  }),

  actions: {
    async fetchList(params = {}) {
      const { page = 1, instrument = '', keyword = '', reset = false } = params

      if (reset) {
        this.list = []
        this.page = 1
        this.hasMore = true
      }

      this.loading = true
      this.instrument = instrument || this.instrument
      this.keyword = keyword || this.keyword

      try {
        const res = await getTeacherList({
          page: reset ? 1 : page,
          pageSize: this.pageSize,
          instrument: this.instrument,
          keyword: this.keyword
        })

        if (res.code === 0) {
          if (reset) {
            this.list = res.data.list
          } else {
            this.list = [...this.list, ...res.data.list]
          }
          this.total = res.data.total
          this.page = res.data.page
          this.hasMore = res.data.hasMore
        }
      } catch (err) {
        console.error('[TeacherStore] 获取列表失败:', err)
      } finally {
        this.loading = false
      }
    },

    async loadMore() {
      if (!this.hasMore || this.loading) return
      await this.fetchList({ page: this.page + 1 })
    },

    async refresh() {
      await this.fetchList({ page: 1, reset: true })
    },

    async search(keyword) {
      await this.fetchList({ keyword, reset: true })
    },

    async filterByInstrument(instrument) {
      await this.fetchList({ instrument, reset: true })
    }
  }
})
