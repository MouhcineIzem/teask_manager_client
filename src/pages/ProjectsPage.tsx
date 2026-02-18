import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {FolderPlus, Plus} from 'lucide-react';
import { projectService } from '../services/project.service';
import { useAuthStore } from '../store/authStore.ts';
import ProjectCard from '../components/project/ProjectCard';
import CreateProjectDialog from '../components/project/CreateProjectDialog';
import Button from '../components/ui/Button';
import EmptyState from "../components/ui/EmptyState.tsx";

export default function ProjectsPage() {
    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const { user, logout } = useAuthStore();

    const { data: projects, isLoading } = useQuery({
        queryKey: ['projects'],
        queryFn: projectService.getAll,
    });

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-gray-900">
                                📋 Task Manager
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">
                Bonjour, {user?.name}
              </span>
                            <Button variant="outline" size="sm" onClick={logout}>
                                Déconnexion
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Mes Projets</h2>
                        <p className="text-gray-600 mt-1">
                            Gérez vos projets et vos tâches en un seul endroit
                        </p>
                    </div>
                    <Button onClick={() => setCreateDialogOpen(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Nouveau projet
                    </Button>
                </div>

                {/* Projects Grid */}
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : projects && projects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        {projects && projects.length === 0 && (
                            <EmptyState
                                icon={FolderPlus}
                                title="Aucun project"
                                description="Commencez par créer votre premier projet pour organiser vos taches"
                                action={{
                                    label: 'Créer un projet',
                                    onClick: () => setCreateDialogOpen(true),
                                }}
                            />
                        )}
                    </div>
                )}
            </main>

            {/* Create Project Dialog */}
            <CreateProjectDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
            />
        </div>
    );
}