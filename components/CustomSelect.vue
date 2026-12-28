<template>
  <div class="relative w-full min-w-0 custom-select-root" :class="{ 'custom-select-open z-50': open, 'z-10': !open }" ref="rootEl">
    <!-- Trigger Button -->
    <button ref="triggerRef"
        type="button" 
        @click="toggle" 
        @keydown="handleTriggerKeydown"
        :disabled="disabled"
        :aria-label="ariaLabel || undefined"
        aria-haspopup="listbox"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="open ? listboxId : undefined"
        class="relative w-full min-w-0 h-11 flex items-center border rounded-lg pl-3.5 pr-10 text-left text-sm transition-colors duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-1 focus-visible:ring-offset-civic-card"
        :class="disabled ? 'bg-civic-surface-low border-civic-line cursor-not-allowed opacity-60' : open ? 'bg-civic-card border-civic-accent cursor-pointer' : 'bg-civic-card border-civic-outline cursor-pointer hover:border-civic-accent focus:border-civic-accent'">
        
        <span class="flex items-center w-full min-w-0">
            <span class="block truncate w-full transition-colors duration-200" 
                  :class="hasActiveValue ? 'text-civic-accent font-semibold' : 'text-civic-ink font-medium'"
                  :title="displayLabel">
                  {{ displayLabel }}
            </span>
        </span>
        
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg class="h-4 w-4 text-civic-muted group-hover:text-civic-accent transition-[transform,color] duration-200 motion-reduce:transition-none" 
                 :class="open ? 'rotate-180 text-civic-accent' : ''" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
        </span>
    </button>

    <!-- Dropdown Menu -->
    <transition
        enter-active-class="transition ease-out duration-200 motion-reduce:transition-none"
        enter-from-class="opacity-0 translate-y-1 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition ease-in duration-100 motion-reduce:transition-none"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-1 scale-95"
    >
      <div v-if="open"
          @keydown="handleMenuKeydown"
          class="absolute mt-1.5 w-full rounded-lg bg-civic-card shadow-lg z-[9999] border border-civic-line overflow-hidden outline-none focus:outline-none">

          <div v-if="displaySearch" class="p-2 bg-civic-paper border-b border-civic-line">
              <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <AppIcon name="magnifying-glass" class="text-civic-accent text-xs" />
                  </div>
                  <input ref="searchInputRef"
                      type="text" 
                      v-model="search" 
                      @click.stop 
                      @keydown.enter.prevent="selectActiveOption"
                      @keydown.escape.stop="closeAndFocusTrigger"
                      role="combobox"
                      aria-autocomplete="list"
                      :aria-expanded="open ? 'true' : 'false'"
                      :aria-controls="listboxId"
                      :aria-activedescendant="activeOptionId"
                      aria-label="Cari opsi"
                      placeholder="Ketik kata kunci" 
                      class="w-full min-h-11 [@media(pointer:fine)]:min-h-9 pl-9 pr-3 text-base sm:text-sm border border-civic-outline rounded-md focus:outline-none focus:border-civic-accent focus:ring-2 focus:ring-civic-accent focus:ring-offset-1 focus:ring-offset-civic-paper transition-colors bg-civic-card text-civic-ink placeholder:text-civic-muted">
              </div>
          </div>

          <ul :id="listboxId"
              ref="listboxRef"
              role="listbox"
              :aria-label="ariaLabel || placeholder"
              :aria-activedescendant="!displaySearch ? activeOptionId : undefined"
              @mouseleave="activeIndex = -1"
              class="max-h-[min(18rem,45dvh)] py-1 text-sm overflow-auto outline-none focus:outline-none [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-civic-line [&::-webkit-scrollbar-thumb]:rounded-full" tabindex="-1">
              <li v-for="(item, index) in filteredData" :key="item.value"
                  :id="`${listboxId}-option-${index}`"
                  role="option"
                  :aria-selected="String(modelValue) === String(item.value) ? 'true' : 'false'"
                  @click="select(item)" 
                  @mouseenter="activeIndex = index"
                  class="mx-1 my-0.5 rounded-md cursor-pointer select-none relative flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 py-2.5 pl-3 pr-9 transition-colors duration-150 outline-none"
                  :class="[
                    String(modelValue) === String(item.value) ? 'font-semibold' : '',
                    index === activeIndex
                      ? 'bg-civic-emerald text-white'
                      : String(modelValue) === String(item.value)
                        ? 'bg-civic-variant text-civic-accent'
                        : 'text-civic-ink'
                  ]">
                  
                  <span class="block truncate">{{ item.label }}</span>

                  <span v-if="String(modelValue) === String(item.value)" 
                        class="absolute inset-y-0 right-0 flex items-center pr-3 transition-colors duration-150"
                        :class="index === activeIndex ? 'text-white' : 'text-civic-accent'">
                      <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                      </svg>
                  </span>
              </li>
              
              <li v-if="filteredData.length === 0" class="px-4 py-6 text-sm text-civic-muted text-center flex flex-col items-center gap-2">
                  <AppIcon name="magnifying-glass-minus" class="text-civic-muted text-lg" />
                  <span>Opsi tidak ditemukan.</span>
              </li>
          </ul>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted, getCurrentInstance } from 'vue';

const instance = getCurrentInstance();
const listboxId = `custom-select-listbox-${instance?.uid ?? 'default'}`;

const props = defineProps({
    modelValue: {
        type: [String, Number],
        default: ''
    },
    options: {
        type: Array,
        default: () => []
    },
    placeholder: {
        type: String,
        default: 'Pilih opsi'
    },
    ariaLabel: {
        type: String,
        default: ''
    },
    labelKey: {
        type: String,
        default: 'label'
    },
    valueKey: {
        type: String,
        default: 'value'
    },
    disabled: {
        type: Boolean,
        default: false
    },
    searchable: {
        type: Boolean,
        default: null
    },
    shouldShowSearch: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['update:modelValue', 'change']);

const open = ref(false);
const search = ref('');
const rootEl = ref(null);
const triggerRef = ref(null);
const searchInputRef = ref(null);
const listboxRef = ref(null);
const activeIndex = ref(-1);

const closeAndFocusTrigger = () => {
    open.value = false;
    activeIndex.value = -1;
    nextTick(() => triggerRef.value?.focus());
};

const openMenu = () => {
    if (props.disabled) return;
    open.value = true;
    const selectedIdx = filteredData.value.findIndex(
        item => String(item.value) === String(props.modelValue)
    );
    activeIndex.value = selectedIdx >= 0 ? selectedIdx : (filteredData.value.length > 0 ? 0 : -1);
    nextTick(() => {
        if (displaySearch.value && searchInputRef.value) {
            searchInputRef.value.focus();
        } else if (listboxRef.value) {
            listboxRef.value.focus();
        }
    });
};

const toggle = () => {
    if (props.disabled) return;
    if (open.value) {
        closeAndFocusTrigger();
    } else {
        openMenu();
    }
};

const displaySearch = computed(() => {
    if (props.searchable === false) return false;
    if (props.searchable === true) return true;
    if (props.shouldShowSearch) return true;
    return props.options.length >= 10;
});


const normalizedOptions = computed(() => {
    return props.options.map(item => {
        if (item && typeof item === 'object') {
            return {
                ...item,
                label: item[props.labelKey] !== undefined ? item[props.labelKey] : item.label,
                value: item[props.valueKey] !== undefined ? item[props.valueKey] : item.value
            };
        }
        return { label: item, value: item };
    });
});

const hasActiveValue = computed(() => {
    return props.modelValue !== '' && props.modelValue !== null && props.modelValue !== undefined;
});

const selectedLabel = computed(() => {
    const selected = normalizedOptions.value.find(item => String(item.value) === String(props.modelValue));
    return selected ? selected.label : null;
});

const displayLabel = computed(() => {
    if (selectedLabel.value !== null) {
        return selectedLabel.value;
    }
    if (hasActiveValue.value) {
        return String(props.modelValue);
    }
    return props.placeholder;
});

const filteredData = computed(() => {
    const term = search.value.toLowerCase().trim();
    if (!term) return normalizedOptions.value;
    return normalizedOptions.value.filter(item => 
        item.label && String(item.label).toLowerCase().includes(term)
    );
});

const activeOptionId = computed(() => {
    if (!open.value || activeIndex.value < 0 || activeIndex.value >= filteredData.value.length) {
        return undefined;
    }
    return `${listboxId}-option-${activeIndex.value}`;
});

const scrollActiveOptionIntoView = () => {
    nextTick(() => {
        if (!listboxRef.value || activeIndex.value < 0) return;
        const el = listboxRef.value.querySelector(`#${listboxId}-option-${activeIndex.value}`);
        if (el && typeof el.scrollIntoView === 'function') {
            el.scrollIntoView({ block: 'nearest' });
        }
    });
};

const moveActiveIndex = (delta) => {
    const len = filteredData.value.length;
    if (len === 0) {
        activeIndex.value = -1;
        return;
    }
    if (activeIndex.value < 0) {
        activeIndex.value = delta > 0 ? 0 : len - 1;
    } else {
        activeIndex.value = (activeIndex.value + delta + len) % len;
    }
    scrollActiveOptionIntoView();
};

const selectActiveOption = () => {
    if (activeIndex.value >= 0 && activeIndex.value < filteredData.value.length) {
        select(filteredData.value[activeIndex.value]);
    }
};

const handleTriggerKeydown = (event) => {
    if (props.disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!open.value) {
            openMenu();
        } else if (event.key === 'ArrowDown') {
            moveActiveIndex(1);
        } else if (event.key === 'ArrowUp') {
            moveActiveIndex(-1);
        } else {
            selectActiveOption();
        }
    } else if (event.key === 'Escape' && open.value) {
        event.preventDefault();
        closeAndFocusTrigger();
    }
};

const handleMenuKeydown = (event) => {
    const len = filteredData.value.length;
    if (event.key === 'Escape') {
        event.preventDefault();
        closeAndFocusTrigger();
    } else if (event.key === 'Tab') {
        open.value = false;
        activeIndex.value = -1;
    } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        moveActiveIndex(1);
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        moveActiveIndex(-1);
    } else if (event.key === 'Home' && len > 0 && event.target !== searchInputRef.value) {
        event.preventDefault();
        activeIndex.value = 0;
        scrollActiveOptionIntoView();
    } else if (event.key === 'End' && len > 0 && event.target !== searchInputRef.value) {
        event.preventDefault();
        activeIndex.value = len - 1;
        scrollActiveOptionIntoView();
    } else if (event.key === 'Enter') {
        event.preventDefault();
        selectActiveOption();
    }
};

watch(filteredData, (newList) => {
    if (!open.value) return;
    activeIndex.value = newList.length > 0 ? 0 : -1;
});

const select = (item) => {
    emit('update:modelValue', item.value);
    emit('change', item.value);
    open.value = false;
    activeIndex.value = -1;
    search.value = '';
    nextTick(() => triggerRef.value?.focus());
};

const handleClickOutside = (event) => {
    if (rootEl.value && !rootEl.value.contains(event.target)) {
        open.value = false;
        activeIndex.value = -1;
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});
</script>
