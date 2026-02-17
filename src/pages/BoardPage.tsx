import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { projectService } from '../services/project.service';
import { useProjectStore } from '../store/projectStore';
import { useEffect } from 'react';
import Button from '../components/ui/Button';

export default function BoardPage() {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const setCurrentProject = useProjectStore((state) => state.setCurrentProject);

    const { data: project, isLoading } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => projectService.getById(projectId!),
        enabled: !!projectId,
    });

    useEffect(() => {
        if (project) {
            setCurrentProject(project);
        }
    }, [project, setCurrentProject]);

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
                    <Button onClick={() => navigate('/')}>
                        Retour aux projets
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                            <h1 className="text-lg font-semibold">{project.name}</h1>
                        </div>

                        <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {project.members.length} membres
              </span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
                    <div className="text-center">
                        <p className="text-gray-500 text-lg mb-2">
                            🚧 Board Kanban à venir...
                        </p>
                        <p className="text-sm text-gray-400">
                            {project.columns.length} colonnes • {project.members.length} membres
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}