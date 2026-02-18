import { api } from '../lib/axios';
import { Column } from '../types';

export const columnService = {
    async create(data: { name: string; projectId: string }): Promise<Column> {
        const response = await api.post<Column>('/columns', data);
        return response.data;
    },

    async update(id: string, data: { name: string }): Promise<Column> {
        const response = await api.put<Column>(`/columns/${id}`, data);
        return response.data;
    },

    async delete(id: string): Promise<void> {
        await api.delete(`/columns/${id}`);
    },

    async reorder(
        projectId: string,
        columnOrders: { id: string; order: number }[]
    ): Promise<Column[]> {
        const response = await api.patch<Column[]>(
            `/columns/project/${projectId}/reorder`,
            { columnOrders }
        );
        return response.data;
    },
};