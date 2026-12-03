import { apiClient } from '@/api/client'

export interface ModelMappingDraft {
  downstream_model_prefix: string
  upstream_model: string
  account_type: string
  effort: string
  enabled: boolean
}

export interface ModelMapping extends ModelMappingDraft {
  id: number
  created_at: string
  updated_at: string
}

const path = '/admin/claude-openai-model-mappings'

export const modelMappingsAPI = {
  async list(): Promise<ModelMapping[]> {
    const { data } = await apiClient.get<ModelMapping[] | null>(path)
    return data ?? []
  },
  async create(mapping: ModelMappingDraft): Promise<ModelMapping> {
    const { data } = await apiClient.post<ModelMapping>(path, mapping)
    return data
  },
  async update(id: number, changes: Partial<ModelMappingDraft>): Promise<ModelMapping> {
    const { data } = await apiClient.put<ModelMapping>(`${path}/${id}`, changes)
    return data
  },
  async delete(id: number): Promise<void> {
    await apiClient.delete(`${path}/${id}`)
  }
}
