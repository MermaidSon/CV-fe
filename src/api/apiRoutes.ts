import api from '@/services/api'
import type { ApiResponse } from '@/types/common'
import type { FullResume } from '@/types/resume'
import type { Owner } from '@/types/owner'
import type { WorkResponse } from '@/types/work'
import type { ExperienceResponse } from '@/types/experience'
import type { Contact } from '@/types/owner'

export async function getResumeData(): Promise<ApiResponse<FullResume>> {
    return await api.get('/resume') as unknown as ApiResponse<FullResume>
}

export async function getOwnerData(): Promise<ApiResponse<{ owner: Owner }>> {
    return await api.get('/owner') as unknown as ApiResponse<{ owner: Owner }>
}

export async function getWorkData(): Promise<ApiResponse<WorkResponse>> {
    return await api.get('/work') as unknown as ApiResponse<WorkResponse>
}

export async function getExperienceData(): Promise<ApiResponse<ExperienceResponse>> {
    return await api.get('/experience') as unknown as ApiResponse<ExperienceResponse>
}

export async function getContactsData(): Promise<ApiResponse<Contact[]>> {
    return await api.get('/contacts') as unknown as ApiResponse<Contact[]>
}

/**
 * Скачивание CV: сначала бэкенд (GET /resume/download),
 * при недоступности — статический файл из public/files/.
 */
const CV_FILENAME = 'CV Vitalii Son.docx'
const STATIC_CV_URL = `${import.meta.env.BASE_URL}files/${encodeURIComponent(CV_FILENAME)}`

export async function downloadCv(): Promise<void> {
    let blob: Blob | null = null
    try {
        const res = await fetch(`${(import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')}/resume/download`)
        if (res.ok) blob = await res.blob()
    } catch {
        /* сервер недоступен — переходим к статике */
    }

    if (!blob || blob.size === 0) {
        const res = await fetch(STATIC_CV_URL)
        if (!res.ok) throw new Error('CV file not found on server or in static fallback.')
        blob = await res.blob()
    }

    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = CV_FILENAME
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
}
