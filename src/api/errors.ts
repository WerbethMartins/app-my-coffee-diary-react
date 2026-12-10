import axios from "axios";
import type { ApiError } from "../types/api";

export function getApiError(error: unknown): {
    message: string;
    details: Record<string, string>;
} {
    if(axios.isAxiosError<ApiError>(error)) {
        if(error.response) {
            return {
                message: error.response.data?.message ?? "Erro inesperado",
                details: error.response.data?.details ?? {},
            };
        }
        return { message: "Não foi possivel conectar ao servidor", details: {} };
    }

    return { message: "Erro inesperado", details: {} };
}