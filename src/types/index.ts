export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface Project {
    id: string;
    name: string;
    description?: string;
    members: ProjectMember[];
    columns: Column[];
    createdAt: string;
    updatedAt: string;
}

export interface ProjectMember {
    id: string;
    userId: string;
    projectId: string;
    role: 'OWNER' | 'ADMIN' | 'MEMBER';
    user: User;
    createdAt: string;
}

export interface Column {
    id: string;
    name: string;
    order: string;
    projectId: string;
    tasks: Task[];
    createdAt: string;
    updatedAt: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    order: number;
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
    dueDate?: string;
    columnId: string;
    assignee?: User;
    assigneeId?: string;
    tags: TaskTag[];
    comments: Comment[];
    _count?: {
        comments: number;
    };
    createdAt: string;
    updatedaAt: string;
}

export interface Comment {
    id: string;
    content: string;
    taskId: string;
    author: User;
    authorId: string;
    createdAt: string;
    updatedAt: string;
}

export interface Tag {
    id: string;
    name: string;
    color: string;
    createdAt: string;
}

export interface TaskTag {
    taskId: string;
    tagId: string;
    tag: Tag;
}

export interface CreateTaskDto {
    title : string;
    description?: string;
    columnId: string;
    assigneeId?: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
    dueDate?: string;
}

export interface UpdateTaskDto {
    title?: string;
    description?: string;
    assigneeId?: string | null;
    priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
    dueDate?: string | null;
}

export interface MoveTaskDto {
    columnId: string;
    order: number;
}