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
        class="relative w-full min-w-0 h-[52px] flex items-center border-2 border-slate-100 rounded-2xl shadow-sm pl-5 pr-12 text-left transition-all duration-300 group outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-700/20"
        :class="disabled ? 'bg-slate-50/80 cursor-not-allowed opacity-75' : 'bg-white cursor-pointer hover:border-slate-200 focus:border-red-700 focus:ring-4 focus:ring-red-700/10'">
        
        <span class="flex items-center w-full min-w-0">
            <span class="block truncate w-full transition-colors duration-300" 
                  :class="hasActiveValue ? 'text-red-700 font-bold' : 'text-slate-700 font-semibold'"
                  :title="displayLabel">
                  {{ displayLabel }}
            </span>
        </span>
        
        <span class="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
            <div class="p-1 rounded-xl bg-slate-50 group-hover:bg-red-50 transition-colors duration-300">
                <svg class="h-5 w-5 text-slate-500 group-hover:text-red-700 transition-transform duration-300" 
                     :class="open ? 'rotate-180 text-red-700' : ''" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
            </div>
        </span>
    </button>

    <!-- Dropdown Menu -->
    <transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 translate-y-1 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-1 scale-95"
    >
      <div v-if="open"
          @keydown="handleMenuKeydown"
          class="absolute mt-1.5 w-full rounded-2xl bg-white shadow-2xl z-[9999] border border-slate-100 overflow-hidden outline-none focus:outline-none focus-visible:outline-none">

          <div v-if="displaySearch" class="p-3 bg-slate-50/50 border-b border-slate-100">
              <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <i class="fas fa-search text-red-700 text-xs" aria-hidden="true"></i>
                  </div>
                  <input ref="searchInputRef"
                      type="text" 
                      v-model="search" 
                      @click.stop 
                      @keydown.enter.prevent="selectActiveOption"
                      @keydown.escape.stop="closeAndFocusTrigger"
                      aria-label="Cari opsi"
                      placeholder="Cari opsi..." 
                      class="w-full pl-10 pr-4 py-2.5 text-sm border-2 border-slate-100 rounded-xl outline-none focus:outline-none focus-visible:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-700/20 transition-all bg-white text-slate-800">
              </div>
          </div>

          <ul :id="listboxId"
              ref="listboxRef"
              role="listbox"
              :aria-label="ariaLabel || placeholder"
              :aria-activedescendant="activeOptionId"
              class="max-h-72 py-2 text-base overflow-auto outline-none focus:outline-none focus-visible:outline-none sm:text-sm [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-300" tabindex="-1">
              <li v-for="(item, index) in filteredData" :key="item.value"
                  :id="`${listboxId}-option-${index}`"
                  role="option"
                  :aria-selected="String(modelValue) === String(item.value) ? 'true' : 'false'"
                  @click="select(item)" 
                  @mouseenter="activeIndex = index"
                  class="mx-2 my-1 rounded-xl text-slate-700 cursor-pointer select-none relative py-3 pl-4 pr-10 transition-all duration-200 group/item outline-none focus:outline-none"
                  :class="[
                    String(modelValue) === String(item.value) ? 'bg-red-50 text-red-700 font-bold' : 'hover:bg-red-700 hover:text-white',
                    index === activeIndex && String(modelValue) !== String(item.value) ? 'ring-2 ring-inset ring-red-700/40 bg-red-50/70' : ''
                  ]">
                  
                  <span class="block truncate">{{ item.label }}</span>

                  <span v-if="String(modelValue) === String(item.value)" 
                        class="absolute inset-y-0 right-0 flex items-center pr-4 text-red-700 group-hover/item:text-white">
                      <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                      </svg>
                  </span>
              </li>
              
              <li v-if="filteredData.length === 0" class="px-4 py-8 text-sm text-slate-500 text-center italic flex flex-col items-center">
                  <div class="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                      <i class="fas fa-search-minus text-slate-300 text-xl" aria-hidden="true"></i>
                  </div>
                  Data tidak ditemukan.
              </li>
          </ul>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue';

let uid = 0;
const listboxId = `custom-select-listbox-${++uid}`;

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
    } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        moveActiveIndex(1);
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        moveActiveIndex(-1);
    } else if (event.key === 'Home' && len > 0) {
        event.preventDefault();
        activeIndex.value = 0;
        scrollActiveOptionIntoView();
    } else if (event.key === 'End' && len > 0) {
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
