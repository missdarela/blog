<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const tableData = [
  {
    title: 'The Benefits of Meditation',
    category:'Local',
    author: 'Tom Brad',
    address: 'No. 189, Grove St, Los Angeles',
    date: '9/14/2024',
    actions: 'Edit/Delete'
  },
  {
    title: 'Exploring World Cuisines',
    category:'Lifestyle',
    author: 'Esther Umoh',
    date: '9/15/2024',
    actions: 'Edit/Delete'
  },
  {
    title: 'Sustainable Business Practices',
    category:'Business',
    author: 'Samuel Quan',
    date: '9/16/2024',
    actions: 'Edit/Delete'
  },
  {
    title: 'The Rise of Remote Work',
    category:'Tech',
    author: 'Idara Etim',
    date: '9/17/2024',
    actions: 'Edit/Delete'
  },
];
</script>
<template>
  <main class="h-screen flex items-center justify-center bg-gray-800">
    <section class="py-14 w-[75%]">
    <h2 class="text-2xl text-white py-5">Admin Dashboard</h2>
    <el-button class="!bg-gray-800 !text-white !text-xl !mb-10">
        <router-link to="/createPost">Create Post</router-link>
        </el-button>
    <el-table :data="tableData" stripe style="font-size:19px; padding-block:30px;">

    <el-table-column prop="title" label="Title" width="180" />
    <el-table-column prop="category" label="Category" width="180" />
    <el-table-column prop="author" label="Author" width="180" />
    <el-table-column prop="date" label="Date" width="180" />
    <el-table-column prop="actions" label="Actions" />

  </el-table>
</section>
  </main>  
</template>