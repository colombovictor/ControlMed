import { api } from "./api"

export interface AlertaResumo {
    titulo: string
    descricao: string
}

export interface ResumoDados {
    mensagens: string[]
    alertas: AlertaResumo[]
}

export async function buscarResumo(): Promise<ResumoDados> {
    const resposta = await api.get<ResumoDados>("/data/resumo.json")
    return resposta.data
}
