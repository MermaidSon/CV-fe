import { ref } from 'vue'

/**
 * Обёртка для асинхронных загрузок с состояниями loading / error и retry.
 * Используется во всех view, чтобы не дублировать try/catch.
 */
export function useAsync<T>(fn: () => Promise<T>, immediate = true) {
  const data = ref<T | null>(null) as { value: T | null }
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function run() {
    loading.value = true
    error.value = null
    try {
      data.value = await fn()
    } catch (e: any) {
      error.value = e?.message ?? 'Request failed'
      data.value = null
    } finally {
      loading.value = false
    }
  }

  if (immediate) run()

  return { data, loading, error, retry: run }
}
