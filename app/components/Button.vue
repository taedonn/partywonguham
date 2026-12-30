<template>
    <button
        v-on:click="click?.()"
        class="w-full h-full p-2 flex justify-center items-center gap-3 shrink-0 rounded-lg border-2 outline-hidden duration-200 bg-orange-f6 border-orange-f6 text-white lg:active:bg-orange-f3 lg:active:border-orange-f3"
    >
        <div v-if="isLoading" class="loader w-5 h-5 border-2 border-white"></div>
        <template v-else>
            <Icon v-if="icon" v-bind:name="icon"/>
            <slot></slot>
        </template>
    </button>
</template>

<script setup lang="ts">
    defineProps<{
        icon?: string,
        isLoading?: boolean,
        click?: () => void,
    }>();
</script>

<style>
    .loader {
        border-style: solid;
        border-bottom-color: transparent;
        border-radius: 50%;
        display: inline-block;
        box-sizing: border-box;
        animation: rotation 1s linear infinite;
    }
    @keyframes rotation {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    } 
</style>
