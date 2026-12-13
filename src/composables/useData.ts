import { store } from '@/stores/store'
import { getOwnerData, getResumeData, getWorkData } from '@/api/apiRoutes'
import { useAsync } from '@/composables/useAsync'

/** Owner: loaded once, then served from the store. */
export async function loadOwner() {
  if (store.ownerLoaded) return store.ownerData
  const res = await getOwnerData()
  store.setOwner(res.data.owner)
  return store.ownerData
}

export async function loadResume() {
  if (store.resumeLoaded) return store.resumeData
  const res = await getResumeData()
  store.setResume(res.data)
  return store.resumeData
}

export async function loadWork() {
  if (store.workLoaded) return store.workData
  const res = await getWorkData()
  store.setWork(res.data)
  return store.workData
}

export const useResume = () => useAsync(loadResume)
export const useWork = () => useAsync(loadWork)