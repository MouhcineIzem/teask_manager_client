import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";


export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
    return new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
    return new Intl.DateTimeFormat('fr-Fr', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date));
}


export function getPriorityColor(priority: string) : string {
    const colors = {
        LOW: 'text-gray-500 bg-gray-100',
        MEDIUM: 'text-blue-500 bg-blue-100',
        HIGH: 'text-orange-500 bg-orange-100',
        URGENT: 'text-red-500 bg-red-100',
    };
    return colors[priority as keyof typeof colors] || colors.MEDIUM;
}


export function getPriorityLabel(priority: string): string {
    const labels = {
        LOW: 'Basse',
        MEDIUM: 'Moyenne',
        HIGH: 'Haute',
        URGENT: 'Urgente',
    };
    return labels[priority as keyof typeof labels] || priority;
}