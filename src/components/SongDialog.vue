<template>
  <div v-if="visible" class="mask" @click.self="close">
    <div class="dialog" role="dialog" aria-modal="true">
      <header class="dialog-head">
        <h2>{{ isEdit ? '编辑歌曲' : '添加歌曲' }}</h2>
        <button type="button" class="close" @click="close">×</button>
      </header>

      <div class="fields">
        <label class="field">
          <span>歌名 <i>*</i></span>
          <input v-model="form.name" type="text" placeholder="例如：晴天" />
        </label>

        <label class="field">
          <span>歌手 <i>*</i></span>
          <input v-model="form.singer" type="text" placeholder="例如：周杰伦" />
        </label>

        <label class="field">
          <span>专辑</span>
          <input v-model="form.album" type="text" placeholder="例如：叶惠美" />
        </label>

        <label class="field">
          <span>时长</span>
          <input v-model="form.duration" type="text" placeholder="例如：04:29" />
        </label>

        <div class="field">
          <span>评分</span>
          <StarRating :rating="form.rating" @change="form.rating = $event" />
        </div>

        <label class="field switch">
          <input v-model="form.liked" type="checkbox" />
          <span>标记为已收藏</span>
        </label>
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <footer class="dialog-foot">
        <button type="button" class="btn" @click="close">取消</button>
        <button type="button" class="btn primary" @click="submit">保存</button>
      </footer>
    </div>
  </div>
</template>

<script>
import StarRating from './StarRating.vue'

function emptyForm() {
  return { name: '', singer: '', album: '', duration: '', rating: 0, liked: false }
}

export default {
  name: 'SongDialog',
  components: { StarRating },
  props: {
    visible: { type: Boolean, default: false },
    song: { type: Object, default: null }
  },
  emits: ['save', 'close'],
  data() {
    return {
      form: emptyForm(),
      error: ''
    }
  },
  computed: {
    isEdit() {
      return Boolean(this.song)
    }
  },
  watch: {
    visible: {
      immediate: true,
      handler(open) {
        if (!open) return
        this.error = ''
        if (this.song) {
          this.form = {
            name: this.song.name,
            singer: this.song.singer,
            album: this.song.album,
            duration: this.song.duration,
            rating: this.song.rating,
            liked: this.song.liked
          }
        } else {
          this.form = emptyForm()
        }
      }
    }
  },
  methods: {
    close() {
      this.$emit('close')
    },
    submit() {
      if (!this.form.name.trim()) {
        this.error = '请填写歌名'
        return
      }
      if (!this.form.singer.trim()) {
        this.error = '请填写歌手'
        return
      }
      this.error = ''
      this.$emit('save', { ...this.form })
    }
  }
}
</script>

<style scoped>
.mask {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(6, 9, 16, 0.68);
  backdrop-filter: blur(4px);
}
.dialog {
  width: 440px;
  max-width: 100%;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  padding: 22px 24px 20px;
  border-radius: 18px;
  background: #171c27;
  border: 1px solid #2f394c;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}
.dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.dialog-head h2 {
  margin: 0;
  font-size: 18px;
  color: #f2f5fa;
}
.close {
  border: none;
  background: transparent;
  color: #8f9bb0;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}
.close:hover {
  color: #eaf0f8;
}
.fields {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: #93a0b4;
}
.field span i {
  color: #ff6b70;
  font-style: normal;
}
.field input[type='text'] {
  width: 100%;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid #37415a;
  background: #1f2735;
  color: #eef2f8;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
}
.field input[type='text']:focus {
  border-color: #4f7cff;
}
.field.switch {
  flex-direction: row;
  align-items: center;
  gap: 8px;
  color: #b9c3d3;
}
.field.switch input {
  width: 16px;
  height: 16px;
  accent-color: #4f7cff;
}
.error {
  margin: 12px 0 0;
  font-size: 13px;
  color: #ff8b8f;
}
.dialog-foot {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
}
.btn {
  padding: 9px 18px;
  border-radius: 10px;
  border: 1px solid #3a4456;
  background: #232b3b;
  color: #d7dee9;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.15s;
}
.btn:hover {
  opacity: 0.88;
}
.btn.primary {
  border-color: #4f7cff;
  background: #4f7cff;
  color: #fff;
}
</style>
