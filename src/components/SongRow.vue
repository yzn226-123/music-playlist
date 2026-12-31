<template>
  <div class="row" :class="{ selected: isSelected }">
    <label class="cell check">
      <input type="checkbox" :checked="isSelected" @change="$emit('select', song.id)" />
    </label>

    <div class="cell title">
      <CoverArt :song="song" :size="38" />
      <div class="title-text">
        <span class="name" :title="song.name">{{ song.name }}</span>
        <span class="singer" :title="song.singer">{{ song.singer }}</span>
      </div>
    </div>

    <div class="cell album" :title="song.album">{{ song.album }}</div>
    <div class="cell duration">{{ song.duration }}</div>

    <div class="cell">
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

    <div class="cell">
      <StarRating :rating="song.rating" @change="$emit('rate', song.id, $event)" />
    </div>

    <div class="cell actions">
      <button type="button" class="btn ghost" @click="$emit('edit', song)">编辑</button>
      <button type="button" class="btn ghost danger" @click="$emit('remove', song)">删除</button>
    </div>
  </div>
</template>

<script>
import CoverArt from './CoverArt.vue'
import StarRating from './StarRating.vue'

export default {
  name: 'SongRow',
  components: { CoverArt, StarRating },
  props: {
    song: { type: Object, required: true },
    isSelected: { type: Boolean, default: false }
  },
  emits: ['select', 'like', 'rate', 'edit', 'remove']
}
</script>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 40px minmax(180px, 1.6fr) minmax(120px, 1fr) 80px 48px 96px 130px;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid #232b3b;
  transition: background 0.15s;
}
.row:hover {
  background: #1b2130;
}
.row.selected {
  background: rgba(79, 124, 255, 0.1);
}
.row:last-child {
  border-bottom: none;
}
.cell {
  min-width: 0;
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #b9c3d3;
}
.check input {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #4f7cff;
}
.title {
  gap: 10px;
}
.title-text {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.name {
  color: #eef2f8;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.singer {
  font-size: 12px;
  color: #8f9bb0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.album {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.duration {
  color: #8f9bb0;
  font-variant-numeric: tabular-nums;
}
.like {
  border: none;
  background: transparent;
  font-size: 18px;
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
.actions {
  gap: 6px;
  justify-content: flex-end;
}
.btn {
  border-radius: 8px;
  padding: 4px 10px;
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

@media (max-width: 820px) {
  .row {
    grid-template-columns: 32px 1.6fr 80px 44px 88px;
  }
  .album,
  .duration {
    display: none;
  }
}
</style>
