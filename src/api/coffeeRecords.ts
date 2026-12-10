import { api } from "./client";
import type { CoffeeRecord, Page } from "../types/api";

export interface CoffeeInput {
    title: string;
    rating: number;
    notes: string;
    tastingNotes?: string;
    price?: string;
    drinkType?: string;
    origin?: string;
    shopId: number;
    shopName: string;
    shopCity: string;
    image?: File;
}

// Função para criar um café
export async function createCoffeeRecord(input: CoffeeInput): Promise<CoffeeRecord> {
    const form = new FormData();
    Object.entries(input).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
        form.append(key, value instanceof File ? value : String(value));
        }
    });
    const { data } = await api.post<CoffeeRecord>("/api/coffee-records", form);
    return data;
}

export async function listMyCoffees(page = 0, size = 10): Promise<Page<CoffeeRecord>> {
    const { data } = await api.get<Page<CoffeeRecord>>("/api/coffee-records", {
        params: { page, size }
    })
    return data;
}

export async function deleteCoffee(id: number): Promise<void> {
    await api.delete(`/api/coffee-records/${id}`);
}