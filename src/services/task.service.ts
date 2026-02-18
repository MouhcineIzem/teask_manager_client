import { api } from '../lib/axios.ts';
import { Task, CreateTaskDto, UpdateTaskDto, MoveTaskDto} from "../types";



export const taskService = {
    async create(data: CreateTaskDto): Promise<Task> {
        const response = await api.post<Task>('/tasks', data);
        return response.data;
    },

    async getById(id: string): Promise<Task> {
        const response = await api.get<Task>(`/tasks/${id}`);
        return response.data;
    },

    async update(id: string, data: UpdateTaskDto): Promise<Task> {
        const response = await api.put<Task>(`/tasks/${id}`, data);
        return response.data;
    },

    async delete(id: string): Promise<void> {
        await api.delete(`/tasks/${id}`);
    },

    async move(id: string, data: MoveTaskDto): Promise<Task> {
        const response = await api.patch<Task>(`/tasks/${id}/move`, data);
        return response.data;
    },

    async addTag(taskId: string, tagId: string): Promise<Task> {
        const response = await api.post<Task>(`/tasks/${taskId}/tags`, { tagId });
        return response.data;
    },

    async removeTag(taskId: string, tagId: string): Promise<Task> {
        const response = await api.delete<Task>(`/tasks/${taskId}/tags/${tagId}`);
        return response.data;
    },
};