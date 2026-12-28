import { defineStore } from "pinia";
import { ref } from "vue";
import type {
  Category,
  CategoryListResponse,
  PaginatedData,
} from "../types/category";
import { getCategories } from "../api/CategoryApi";
import { getCookieEncrypted } from "../services/Cookie";

export const useCategoryStore = defineStore("category", () => {
  const categories = ref<CategoryListResponse>();
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchCategories = async () => {
    loading.value = true;
    error.value = null;

    try {
      const token = await getCookieEncrypted("token");
      
      categories.value = await getCategories(token);
    } catch (cause) {
      error.value =
        cause instanceof Error ? cause.message : "Data gagal diambil";
    } finally {
      loading.value = false;
    }
  };

  return {
    categories,
    loading,
    error,
    fetchCategories,
  };
});
