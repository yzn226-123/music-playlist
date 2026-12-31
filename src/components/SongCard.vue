<template>
  <article class="card" :class="{ selected: isSelected }">
    <label class="check">
      <input type="checkbox" :checked="isSelected" @change="$emit('select', song.id)" />
    </label>

    <div class="card-top">
      <CoverArt :song="song" :size="64" />
      <div class="meta">
        <h3 class="name" :title="song.name">{{ song.name }}</h3>
        <p class="singer">{{ song.singer }}</p>
      </div>
      <button
        type="button"
        class="like"
        :class="{ active: song.liked }"
        :title="song.liked ? '取消收藏' : '收藏'"
        @click="$emit('like', song.id)"
      >
        {{ song.liked ? '♥' : '♡' }}
      </button>
    </div>

    <dl class="info">
      <div>
        <dt>专辑</dt>
        <dd :title="song.album">{{ song.album }}</dd>
      </div>
      <div>
        <dt>时长</dt>
        <dd>{{ song.duration }}</dd>
      </div>
    </dl>

    <div class="card-bottom">
      <StarRating :rating="song.rating" @change="$emit('rate', song.id, $event)" />
      <div class="actions">
        <button type="button" class="btn ghost" @click="$emit('edit', song)">编辑</button>
        <button type="button" class="btn ghost danger" @click="$emit('remove', song)">删除</button>
      </div>
    </div>
  </article>
</template>

<script>
import CoverArt from './CoverArt.vue'
import StarRating from './StarRating.vue'

export default {
  name: 'SongCard',
  components: { CoverArt, StarRating },
  props: {
    song: { type: Object, required: true },
    isSelected: { type: Boolean, default: false }
  },
  emits: ['select', 'like', 'rate', 'edit', 'remove']
}
</script>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
  border-radius: 16px;
  background: linear-gradient(180deg, #1c2231, #171c27);
  border: 1px solid #2a3242;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
}
.card:hover {
  transform: translateY(-2px);
  border-color: #3c4a66;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.32);
}
.card.selected {
  border-color: #4f7cff;
  box-shadow: 0 0 0 1px #4f7cff inset;
}
.check {
  position: absolute;
  top: 12px;
  right: 12px;
}
.check input {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #4f7cff;
}
.card-top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 22px;
}
.meta {
  min-width: 0;
  flex: 1;
}
.name {
  margin: 0 0 4px;
  font-size: 16px;
  color: #f2f5fa;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.singer {
  margin: 0;
  font-size: 13px;
  color: #8f9bb0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.like {
  border: none;
  background: transparent;
  font-size: 20px;
  line-height: 1;
  color: #3f4859;
  cursor: pointer;
  transition: color 0.15s, transform 0.15s;
}
.like:hover {
  transform: scale(1.15);
}
.like.active {
  color: #ff5c8a;
}
.info {
  display: flex;
  gap: 18px;
  margin: 0;
  font-size: 13px;
}
.info div {
  min-width: 0;
  display: flex;
  gap: 6px;
}
.info dt {
  color: #6d788b;
  flex-shrink: 0;
}
.info dd {
  margin: 0;
  color: #b9c3d3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.card-bottom {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px dashed #2a3242;
}
.actions {
  display: flex;
  gap: 6px;
}
.btn {
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 13px;
  cursor: pointer;
  border: 1px solid transparent;
  background: transparent;
  color: #aab4c5;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}
.btn.ghost:hover {
  background: #232b3b;
  color: #eaf0f8;
  border-color: #3a4456;
}
.btn.ghost.danger:hover {
  background: rgba(229, 72, 77, 0.14);
  color: #ff8b8f;
  border-color: rgba(229, 72, 77, 0.5);
}
</style>
