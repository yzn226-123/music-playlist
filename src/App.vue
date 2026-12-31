<template>
  <div class="app">
    <header class="hero">
      <div class="hero-text">
        <p class="eyebrow">Vue 3 · Pinia · localStorage</p>
        <h1>我的音乐歌单</h1>
        <p class="sub">收藏喜欢的歌，打个分，随时回来看看。刷新页面数据也不会丢。</p>
      </div>
      <div class="stats">
        <div class="stat">
          <b>{{ store.total }}</b>
          <span>首歌曲</span>
        </div>
        <div class="stat">
          <b>{{ store.likedCount }}</b>
          <span>已收藏</span>
        </div>
        <div class="stat">
          <b>{{ store.selectedCount }}</b>
          <span>已选中</span>
        </div>
      </div>
    </header>

    <section class="toolbar">
      <div class="search">
        <span class="search-icon">🔍</span>
        <input v-model="store.keyword" type="text" placeholder="搜索歌名、歌手或专辑" />
        <button v-if="store.keyword" type="button" class="clear" @click="store.keyword = ''">×</button>
      </div>

      <div class="tabs">
        <button
          v-for="tab in filterTabs"
          :key="tab.value"
          type="button"
          class="tab"
          :class="{ on: store.filter === tab.value }"
          @click="store.setFilter(tab.value)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="view-switch">
        <button
          type="button"
          class="view-btn"
          :class="{ on: store.viewMode === 'card' }"
          @click="store.setViewMode('card')"
        >
          卡片
        </button>
        <button
          type="button"
          class="view-btn"
          :class="{ on: store.viewMode === 'list' }"
          @click="store.setViewMode('list')"
        >
          列表
        </button>
      </div>
    </section>

    <section class="action-bar">
      <label class="select-all">
        <input type="checkbox" :checked="store.isAllSelected" @change="store.toggleSelectAll" />
        全选
      </label>
      <span class="count">当前显示 {{ store.visibleSongs.length }} 首</span>

      <div class="spacer"></div>

      <button type="button" class="btn primary" @click="openAdd">+ 添加歌曲</button>
      <button
        type="button"
        class="btn danger"
        :disabled="store.selectedCount === 0"
        @click="removeSelected"
      >
        批量删除<template v-if="store.selectedCount">（{{ store.selectedCount }}）</template>
      </button>
      <button type="button" class="btn ghost" @click="resetDemo">恢复示例数据</button>
    </section>

    <main v-if="store.visibleSongs.length > 0">
      <div v-if="store.viewMode === 'card'" class="grid">
        <SongCard
          v-for="song in store.visibleSongs"
          :key="song.id"
          :song="song"
          :is-selected="store.selectedIds.includes(song.id)"
          @select="store.toggleSelect"
          @like="store.toggleLike"
          @rate="rate"
          @edit="openEdit"
          @remove="askRemove"
        />
      </div>

      <div v-else class="list">
        <div class="list-head">
          <span></span>
          <span>歌曲</span>
          <span class="col-album">专辑</span>
          <span class="col-duration">时长</span>
          <span>收藏</span>
          <span>评分</span>
          <span class="col-actions">操作</span>
        </div>
        <SongRow
          v-for="song in store.visibleSongs"
          :key="song.id"
          :song="song"
          :is-selected="store.selectedIds.includes(song.id)"
          @select="store.toggleSelect"
          @like="store.toggleLike"
          @rate="rate"
          @edit="openEdit"
          @remove="askRemove"
        />
      </div>
    </main>

    <div v-else class="empty">
      <p class="empty-title">{{ store.total === 0 ? '歌单还是空的' : '没有找到匹配的歌曲' }}</p>
      <p class="empty-sub">
        {{
          store.total === 0
            ? '点击「+ 添加歌曲」建立你的第一首歌。'
            : '换个关键词，或者把筛选切回「全部」。'
        }}
      </p>
      <button type="button" class="btn primary" @click="openAdd">+ 添加歌曲</button>
    </div>

    <footer class="foot">
      数据保存在本机浏览器 localStorage 里，换浏览器或清缓存会丢失。
    </footer>

    <SongDialog
      :visible="dialogVisible"
      :song="editingSong"
      @save="saveSong"
      @close="dialogVisible = false"
    />

    <transition name="toast">
      <div v-if="toast" class="toast">{{ toast }}</div>
    </transition>
  </div>
</template>

<script>
import { useMusicStore } from './stores/music'
import SongCard from './components/SongCard.vue'
import SongRow from './components/SongRow.vue'
import SongDialog from './components/SongDialog.vue'

export default {
  name: 'App',
  components: { SongCard, SongRow, SongDialog },
  data() {
    return {
      store: useMusicStore(),
      dialogVisible: false,
      editingSong: null,
      toast: '',
      timer: null,
      filterTabs: [
        { value: 'all', label: '全部' },
        { value: 'liked', label: '已收藏' },
        { value: 'unliked', label: '未收藏' }
      ]
    }
  },
  methods: {
    openAdd() {
      this.editingSong = null
      this.dialogVisible = true
    },
    openEdit(song) {
      this.editingSong = song
      this.dialogVisible = true
    },
    saveSong(form) {
      if (this.editingSong) {
        this.store.updateSong(this.editingSong.id, {
          name: form.name.trim(),
          singer: form.singer.trim(),
          album: form.album.trim() || '未知专辑',
          duration: form.duration.trim() || '00:00',
          rating: Number(form.rating) || 0,
          liked: Boolean(form.liked)
        })
        this.showToast('已保存修改')
      } else {
        this.store.addSong(form)
        this.showToast('已添加歌曲')
      }
      this.dialogVisible = false
      this.editingSong = null
    },
    rate(id, value) {
      this.store.setRating(id, value)
    },
    askRemove(song) {
      if (!window.confirm(`确定删除《${song.name}》吗？`)) return
      this.store.removeSong(song.id)
      this.showToast('已删除 1 首')
    },
    removeSelected() {
      const count = this.store.selectedCount
      if (count === 0) return
      if (!window.confirm(`确定删除选中的 ${count} 首歌曲吗？`)) return
      this.store.removeSelected()
      this.showToast(`已删除 ${count} 首`)
    },
    resetDemo() {
      if (!window.confirm('会覆盖当前歌单，恢复成示例数据，确定吗？')) return
      this.store.resetDemoData()
      this.showToast('已恢复示例数据')
    },
    showToast(text) {
      this.toast = text
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.toast = ''
      }, 1800)
    }
  },
  beforeUnmount() {
    clearTimeout(this.timer)
  }
}
</script>

<style scoped>
.app {
  max-width: 1180px;
  margin: 0 auto;
  padding: 36px 20px 60px;
}

/* 头部 */
.hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding: 26px 28px;
  border-radius: 20px;
  background:
    radial-gradient(900px 260px at 0% 0%, rgba(79, 124, 255, 0.22), transparent 60%),
    radial-gradient(700px 240px at 100% 20%, rgba(255, 92, 138, 0.16), transparent 60%),
    linear-gradient(180deg, #1d2333, #171c27);
  border: 1px solid #2a3242;
}
.eyebrow {
  margin: 0 0 6px;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #7b8aa2;
}
.hero h1 {
  margin: 0 0 8px;
  font-size: 30px;
  letter-spacing: -0.02em;
  color: #f4f7fb;
}
.sub {
  margin: 0;
  font-size: 14px;
  color: #93a0b4;
}
.stats {
  display: flex;
  gap: 10px;
}
.stat {
  min-width: 78px;
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(15, 19, 28, 0.55);
  border: 1px solid #2f394c;
  text-align: center;
}
.stat b {
  display: block;
  font-size: 20px;
  color: #eef2f8;
  line-height: 1.2;
}
.stat span {
  font-size: 12px;
  color: #7b8aa2;
}

/* 工具栏 */
.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 20px 0 12px;
}
.search {
  position: relative;
  flex: 1 1 260px;
  display: flex;
  align-items: center;
  background: #1a202c;
  border: 1px solid #2f394c;
  border-radius: 12px;
  padding: 0 12px;
  transition: border-color 0.15s;
}
.search:focus-within {
  border-color: #4f7cff;
}
.search-icon {
  font-size: 13px;
  opacity: 0.6;
}
.search input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 11px 10px;
  color: #eef2f8;
  font-size: 14px;
  outline: none;
}
.clear {
  border: none;
  background: transparent;
  color: #7b8aa2;
  font-size: 18px;
  cursor: pointer;
}
.tabs {
  display: flex;
  padding: 4px;
  gap: 4px;
  background: #1a202c;
  border: 1px solid #2f394c;
  border-radius: 12px;
}
.tab {
  border: none;
  background: transparent;
  padding: 7px 14px;
  border-radius: 9px;
  font-size: 13px;
  color: #93a0b4;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.tab.on {
  background: #4f7cff;
  color: #fff;
}
.view-switch {
  display: flex;
  padding: 4px;
  gap: 4px;
  background: #1a202c;
  border: 1px solid #2f394c;
  border-radius: 12px;
}
.view-btn {
  border: none;
  background: transparent;
  padding: 7px 14px;
  border-radius: 9px;
  font-size: 13px;
  color: #93a0b4;
  cursor: pointer;
}
.view-btn.on {
  background: #2b3550;
  color: #eef2f8;
}

/* 操作条 */
.action-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.select-all {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: #93a0b4;
  cursor: pointer;
}
.select-all input {
  width: 16px;
  height: 16px;
  accent-color: #4f7cff;
  cursor: pointer;
}
.count {
  font-size: 13px;
  color: #6d788b;
}
.spacer {
  flex: 1;
}
.btn {
  padding: 9px 16px;
  border-radius: 11px;
  border: 1px solid #3a4456;
  background: #232b3b;
  color: #d7dee9;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.15s, transform 0.15s;
}
.btn:hover:not(:disabled) {
  opacity: 0.88;
  transform: translateY(-1px);
}
.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.btn.primary {
  border-color: #4f7cff;
  background: #4f7cff;
  color: #fff;
}
.btn.danger {
  border-color: rgba(229, 72, 77, 0.65);
  background: rgba(229, 72, 77, 0.16);
  color: #ff9a9d;
}
.btn.ghost {
  background: transparent;
  color: #93a0b4;
}

/* 内容 */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
.list {
  background: #171c27;
  border: 1px solid #2a3242;
  border-radius: 16px;
  overflow: hidden;
}
.list-head {
  display: grid;
  grid-template-columns: 40px minmax(180px, 1.6fr) minmax(120px, 1fr) 80px 48px 96px 130px;
  gap: 10px;
  padding: 12px 14px;
  background: #1e2534;
  font-size: 12px;
  color: #8f9bb0;
  letter-spacing: 0.04em;
}
.list-head .col-actions {
  text-align: right;
}
@media (max-width: 820px) {
  .list-head {
    grid-template-columns: 32px 1.6fr 80px 44px 88px;
  }
  .col-album,
  .col-duration {
    display: none;
  }
}

/* 空状态 */
.empty {
  padding: 64px 20px;
  text-align: center;
  background: #171c27;
  border: 1px dashed #2f394c;
  border-radius: 16px;
}
.empty-title {
  margin: 0 0 8px;
  font-size: 17px;
  color: #dfe6f0;
}
.empty-sub {
  margin: 0 0 18px;
  font-size: 13px;
  color: #7b8aa2;
}

/* 页脚 */
.foot {
  margin-top: 28px;
  text-align: center;
  font-size: 12px;
  color: #5c6779;
}

/* 提示 */
.toast {
  position: fixed;
  left: 50%;
  bottom: 34px;
  transform: translateX(-50%);
  padding: 10px 20px;
  border-radius: 999px;
  background: rgba(23, 28, 39, 0.96);
  border: 1px solid #3a4456;
  color: #eef2f8;
  font-size: 13px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  z-index: 100;
}
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
