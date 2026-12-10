import { api } from "./client";
import type { LoginRequest, LoginResponse, UserResponse } from "../types/api";

export async function loginRequest(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/api/users/login", data);
    return response.data;
}

export interface RegisterInput {
    username: string;
    fullName?: string;
    email: string;
    password: string;
    profilePicture?: File;
}

export async function registerRequest(input: RegisterInput): Promise<UserResponse> {
    const form = new FormData();
    form.append("username", input.username);
    form.append("email", input.email);
    form.append("password", input.password);
    if(input.fullName) form.append("fullName", input.fullName);
    if(input.profilePicture) form.append("profilePicture", input.profilePicture);

    const response = await api.post<UserResponse>("/api/users/register", form);
    return response.data;
}