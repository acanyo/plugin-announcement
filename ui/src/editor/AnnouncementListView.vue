<script lang="ts" setup>
import type { NodeViewProps } from "@halo-dev/richtext-editor";
import { NodeViewWrapper } from "@halo-dev/richtext-editor";
import { computed } from "vue";
import MdiBullhorn from "~icons/mdi/bullhorn";

const props = defineProps<NodeViewProps>();

const pageSize = computed({
  get: () => {
    return (props.node?.attrs.pageSize as number) || 10;
  },
  set: (value: number) => {
    props.updateAttributes({ pageSize: value });
  },
});
</script>

<template>
  <NodeViewWrapper
    as="div"
    data-announcement-ui
    :class="[
      'announcement-list-container',
      { 'announcement-list-container--selected': selected },
    ]"
  >
    <div class="announcement-list-nav">
      <div class="announcement-list-nav-start">
        <MdiBullhorn class="announcement-list-icon" />
        <span>公告列表</span>
      </div>
      <div class="announcement-list-nav-end">
        <label class="announcement-list-label">
          每页显示：
          <input
            v-model.number="pageSize"
            type="number"
            min="1"
            max="50"
            class="announcement-list-input"
          />
          条
        </label>
      </div>
    </div>
    <div class="announcement-list-preview">
      <div class="announcement-list-hint">
        此组件将在前台显示公告列表
      </div>
    </div>
  </NodeViewWrapper>
</template>

<style>
@layer halo-plugins.announcement {
  .announcement-list-container {
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius);
    background: var(--ui-color-surface);
    overflow: hidden;
    margin-top: 0.75em;
  }

  .announcement-list-container--selected {
    border-color: var(--ui-color-primary);
    box-shadow: 0 0 0 2px var(--ui-color-primary-soft);
  }

  .announcement-list-nav {
    border-bottom: 1px solid var(--ui-color-border);
    display: flex;
    padding: 8px 12px;
    align-items: center;
    background: var(--ui-color-surface-subtle);
  }

  .announcement-list-nav-start {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 500;
    color: var(--ui-color-foreground);
  }

  .announcement-list-icon {
    width: 18px;
    height: 18px;
    color: var(--ui-color-foreground-muted);
  }

  .announcement-list-nav-end {
    display: flex;
    align-items: center;
  }

  .announcement-list-label {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: var(--ui-color-foreground-secondary);
  }

  .announcement-list-input {
    width: 60px;
    padding: 4px 8px;
    border: 1px solid var(--ui-color-input);
    border-radius: var(--ui-radius-sm);
    background: var(--ui-color-surface);
    color: var(--ui-color-foreground);
    font-size: 13px;
  }

  .announcement-list-input:focus {
    outline: none;
    border-color: var(--ui-color-primary);
    box-shadow: 0 0 0 2px var(--ui-color-primary-soft);
  }

  .announcement-list-preview {
    padding: 16px;
    background: var(--ui-color-surface);
  }

  .announcement-list-hint {
    font-size: 13px;
    color: var(--ui-color-foreground-muted);
    text-align: center;
  }
}
</style>
