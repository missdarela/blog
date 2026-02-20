<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const create = reactive({
  title: "",
  category: "",
  author: "",
  description: "",
  content: "",
  imageUrl: "",
});

function createArticle() {
  router.push("");
}
</script>

<template>
  <main class="flex items-center justify-center bg-gray-800 py-14">
    <section class="bg-white rounded-2xl p-5 md:p-10 md:w-1/2">
    <h2 class="text-3xl text-black pb-7">Create Article</h2>

      <el-form label-position="top" @submit.prevent="createArticle()">
        <el-form-item label="Title">
          <el-input
            v-model="create.title"
            size="large"
            type="text"
            placeholder="Title"
          />
        </el-form-item>

        <el-form-item label="Category">
          <el-input
            v-model="create.category"
            size="large"
            type="text"
            placeholder="Category"
          />
        </el-form-item>

        <el-form-item label="Author">
          <el-input
            v-model="create.author"
            size="large"
            type="text"
            placeholder="Author"
          />
        </el-form-item>

        <el-form-item label="Description">
          <el-input
            v-model="create.description"
            :rows="2"
            type="textarea"
            placeholder="Please input"
          />
        </el-form-item>

        <el-form-item label="Content">
          <el-input
            v-model="create.content"
            :rows="6"
            type="textarea"
            placeholder="Content"
          />
        </el-form-item>

        <el-form-item label="Image Url">
          <el-input
            v-model="create.imageUrl"
            size="large"
            type="text"
            placeholder="Image Url"
          />
        </el-form-item>

        <el-button class="!bg-gray-800 !text-white" @click="createArticle()">
          Create Article</el-button
        >
      </el-form>
    </section>
  </main>
</template>
