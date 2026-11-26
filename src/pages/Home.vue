<script setup>
// Khai báo state data có giá trị mặc định là []
import {ref, reactive, onMounted} from 'vue';
import { getProductHome } from '@/services/product';

const state = reactive({
    data: []
});

// const data = ref([]);

onMounted(()=>{
    getData();
});

const getData = async ()=>{
    const data = await getProductHome();
    console.log(data);
    state.data = data ?? [];
    // Nếu data != null => state.data = data
    // Nếu data == null => state.data = []
}

</script>

<template>
    <h1 class="text-danger">Trang chủ</h1>
</template>

<style scoped>
</style>