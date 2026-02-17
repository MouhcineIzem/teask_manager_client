import { api } from '../lib/axios';
import { Project } from '../types';


export const projectService = {
    async getAll(): Promise<Project[]> {
        const response = await api.get<Project[]>('/projects');
        return response.data;
    },

    async getById(id: string) : Promise<Project> {
        const response = await api.get<Project>(`/projects/${id}`);
        return response.data;
    },

    async create(data: { name: string; description?: string }): Promise<Project> {
        const response = await api.post<Project>('/projects', data);
        return response.data;
    },

    async update(
        id: string,
        data: { name: string; description?: string }
    ): Promise<Project> {
        const response = await api.put<Project>(`/projects/${id}`, data);
        return response.data;
    },

    async delete(id: string): Promise<void> {
        await api.delete(`/projects/${id}`);
    },

    async addMember(
        projectId: string,
        data: { email: string; role?: 'MEMBER' | 'ADMIN' }
    ): Promise<any> {
        const response = await api.post(`/projects/${projectId}/members`, data);
        return response.data;
    },

    async removeMember(projectId: string, memberId: string): Promise<void> {
        await api.delete(`/projects/${projectId}/members/${memberId}`);
    },

    async updateMemberRole(
        projectId: string,
        memberId: string,
        role: 'MEMBER' | 'ADMIN'
    ): Promise<any> {
        const response = await api.patch(
            `/projects/${projectId}/members/${memberId}/role`,
            { role }
        );
        return response.data;
    },
};