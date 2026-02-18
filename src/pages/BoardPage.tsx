import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Settings, Users } from 'lucide-react';
import { projectService } from '../services/project.service';
import { useProjectStore } from '../store/projectStore.ts';
import { useAuthStore } from '../store/authStore.ts';
import { useEffect } from 'react';
import Button from '../components/ui/Button';
import Board from '../components/board/Board';

export default function BoardPage() {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const setCurrentProject = useProjectStore((state) => state.setCurrentProject);
    const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

    const { data: project, isLoading } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => projectService.getById(projectId!),
        enabled: !!projectId,
        refetchInterval: 30000, // Refresh toutes les 30 secondes
    });

    useEffect(() => {
        if (project) {
            setCurrentProject(project);
        }
    }, [project, setCurrentProject]);

    const handleTaskClick = (taskId: string) => {
        setSelectedTaskId(taskId);
        // On implémentera le modal de détails au jour 11
        console.log('Task clicked:', taskId);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        Projet non trouvé
                    </h2>
                    <Button onClick={() => navigate('/')}>Retour aux projets</Button>
                </div>
            </div>
        );
    }

    const totalTasks = project.columns.reduce(
        (acc, col) => acc + (col.tasks?.length || 0),
        0
    );


    const currentMember = project.members.find((m) => m.userId === user?.id);
    const isOwnerOrAdmin =
        currentMember?.role === 'OWNER' || currentMember?.role === 'ADMIN';

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
                <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate('/')}
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Retour
                            </Button>
                            <div className="h-6 w-px bg-gray-300" />
                            <div>
                                <h1 className="text-lg font-semibold">{project.name}</h1>
                                {project.description && (
                                    <p className="text-xs text-gray-500">{project.description}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span>📋 {totalTasks} tâches</span>
                                <span>•</span>
                                <span>{project.columns.length} colonnes</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Members */}
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Users className="w-4 h-4" />
                                <span>{project.members.length}</span>
                            </div>

                            {/* Settings (only for owner/admin) */}
                            {isOwnerOrAdmin && (
                                <Button variant="ghost" size="sm">
                                    <Settings className="w-4 h-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Board project={project} onTaskClick={handleTaskClick} />
            </main>
        </div>
    );
}