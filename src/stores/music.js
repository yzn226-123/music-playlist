import { defineStore } from 'pinia'

const STORAGE_KEY = 'music-playlist-v1'

/** 初始示例数据（首次打开时才有，删光后不会自动恢复） */
function createSeedSongs() {
  return [
    { id: 1, name: '晴天', singer: '周杰伦', album: '叶惠美', duration: '04:29', liked: true, rating: 5 },
    { id: 2, name: '稻香', singer: '周杰伦', album: '魔杰座', duration: '03:43', liked: false, rating: 4 },
    { id: 3, name: '光年之外', singer: '邓紫棋', album: '光年之外', duration: '03:55', liked: true, rating: 5 },
    { id: 4, name: '起风了', singer: '买辣椒也用券', album: '起风了', duration: '05:24', liked: false, rating: 4 },
    { id: 5, name: '孤勇者', singer: '陈奕迅', album: '孤勇者', duration: '04:16', liked: true, rating: 5 },
    { id: 6, name: '夜曲', singer: '周杰伦', album: '十一月的萧邦', duration: '03:50', liked: false, rating: 3 }
  ]
}

/** 从浏览器缓存读取，读不到返回 null */
function readCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    return Array.isArray(data.songs) ? data.songs : null
  } catch (err) {
    console.warn('读取本地缓存失败：', err)
    return null
  }
}

export const useMusicStore = defineStore('music', {
  state: () => {
    const cached = readCache()
    return {
      songs: cached === null ? createSeedSongs() : cached,
      selectedIds: [],
      keyword: '',
      filter: 'all', // all | liked | unliked
      viewMode: 'card' // card | list
    }
  },

  getters: {
    total: (state) => state.songs.length,

    likedCount: (state) => state.songs.filter((song) => song.liked).length,

    selectedCount: (state) => state.selectedIds.length,

    /** 搜索 + 收藏筛选后的结果 */
    visibleSongs: (state) => {
      const key = state.keyword.trim().toLowerCase()
      return state.songs.filter((song) => {
        const matchKeyword =
          !key ||
          song.name.toLowerCase().includes(key) ||
          song.singer.toLowerCase().includes(key) ||
          song.album.toLowerCase().includes(key)

        const matchFilter =
          state.filter === 'all' ||
          (state.filter === 'liked' && song.liked) ||
          (state.filter === 'unliked' && !song.liked)

        return matchKeyword && matchFilter
      })
    },

    isAllSelected: (state) =>
      state.songs.length > 0 && state.songs.every((song) => state.selectedIds.includes(song.id))
  },

  actions: {
    /** 写入浏览器缓存，实现持久化 */
    persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ songs: this.songs }))
      } catch (err) {
        console.warn('写入本地缓存失败：', err)
      }
    },

    addSong(form) {
      this.songs.unshift({
        id: Date.now(),
        name: form.name.trim(),
        singer: form.singer.trim(),
        album: (form.album || '').trim() || '未知专辑',
        duration: (form.duration || '').trim() || '00:00',
        liked: Boolean(form.liked),
        rating: Number(form.rating) || 0
      })
      this.persist()
    },

    updateSong(id, patch) {
      const song = this.songs.find((item) => item.id === id)
      if (!song) return
      Object.assign(song, patch)
      this.persist()
    },

    removeSong(id) {
      this.songs = this.songs.filter((item) => item.id !== id)
      this.selectedIds = this.selectedIds.filter((item) => item !== id)
      this.persist()
    },

    /** 批量删除选中项 */
    removeSelected() {
      if (this.selectedIds.length === 0) return 0
      const count = this.selectedIds.length
      this.songs = this.songs.filter((item) => !this.selectedIds.includes(item.id))
      this.selectedIds = []
      this.persist()
      return count
    },

    toggleLike(id) {
      const song = this.songs.find((item) => item.id === id)
      if (!song) return
      song.liked = !song.liked
      this.persist()
    },

    setRating(id, rating) {
      const song = this.songs.find((item) => item.id === id)
      if (!song) return
      // 再点一次同样的星数就取消评分
      song.rating = song.rating === rating ? 0 : rating
      this.persist()
    },

    toggleSelect(id) {
      if (this.selectedIds.includes(id)) {
        this.selectedIds = this.selectedIds.filter((item) => item !== id)
      } else {
        this.selectedIds = [...this.selectedIds, id]
      }
    },

    toggleSelectAll() {
      if (this.isAllSelected) {
        this.selectedIds = []
      } else {
        this.selectedIds = this.songs.map((item) => item.id)
      }
    },

    clearSelection() {
      this.selectedIds = []
    },

    setFilter(filter) {
      this.filter = filter
    },

    setViewMode(mode) {
      this.viewMode = mode
    },

    /** 恢复示例数据，方便演示 */
    resetDemoData() {
      this.songs = createSeedSongs()
      this.selectedIds = []
      this.keyword = ''
      this.filter = 'all'
      this.persist()
    }
  }
})
