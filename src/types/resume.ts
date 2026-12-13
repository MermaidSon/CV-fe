export interface ResumeItem {
    company: string
    company_url?: string | null
    position: string
    period: string
    description: string
    works: string[]
}

export interface FullResume {
    resume: ResumeItem[]
}
