export interface CoffeeRecord {
    id: number;
    title: string;
    tastingNotes: string | null;
    notes: string | null;
    rating: number;
    price: number | null;
    drinkType: string | null;
    origin: string | null;
    imageUrl: string | null;
    fullImageUrl: string | null;
    recordedAt: string;
    userId: number;
    username: string;
    shopId: number | null;
    shopName: string | null;
    shopAddress: string | null;
}

export interface Shop {
    id: number;
    name: string;
    address: string | null;
    description: string | null;
    city: string;
    phone: string | null;
    imageUrl: string | null;
    totalCoffeesRegistered: number;
    notaMedia: number | null;
}

export interface Page<T> {
    content: T[];
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    toatalPages: number;
    last: boolean;
}

export interface LoginRequest {
    userNameOrEmail: string;
    password: string;
}

export interface LoginResponse{
    userId: number;
    username: string;
    email: string;
    token: string;
    type: string | null;
}

export interface UserResponse {
    id: number;
    username: string;
    email: string;
    fullName: string | null;
    profilePictureUrl: string | null;
    createdAt: string;
}

// Dados de usuário guardados na sessão
export interface SessionUser {
    userId: number;
    username: string;
    email: string;
}

// Dados de erro retornados pela API
export interface ApiError {
    message: string;
    details: Record<string, string>;
}