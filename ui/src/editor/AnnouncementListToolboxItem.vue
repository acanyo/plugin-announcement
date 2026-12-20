<script lang="ts" setup>
import type { Editor } from "@halo-dev/richtext-editor";
import MdiBullhorn from "~icons/mdi/bullhorn";

const props = defineProps<{
  editor: Editor;
}>();

function handleClick() {
  props.editor.chain().focus().setAnnouncementList({}).run();
}
</script>

<template>
  <button
    data-announcement-ui
    class="announcement-toolbox-item"
    @click="handleClick"
  >
    <MdiBullhorn class="announcement-toolbox-icon" />
    <span>公告列表</span>
  </button>
</template>

<style scoped>
@layer halo-plugins.announcement {
  .announcement-toolbox-item {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 8px 12px;
    background: none;
    border: none;
    border-radius: var(--ui-radius-sm);
    font-size: 14px;
    color: var(--ui-color-foreground);
    cursor: pointer;
    text-align: left;
    transition: background 0.15s;
  }

  .announcement-toolbox-item:hover {
    background: var(--ui-color-surface-hover);
  }

  .announcement-toolbox-icon {
    width: 18px;
    height: 18px;
    color: var(--ui-color-foreground-muted);
  }
}
</style>
