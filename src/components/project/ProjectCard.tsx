import { useNavigate } from 'react-router-dom';
import { Users, Columns3 } from 'lucide-react';
import { Project } from '../../types';
import { formatDate } from '../../lib/utils';
import Button from '../ui/Button';

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const navigate = useNavigate();

    const totalTasks = project.columns.reduce(
        (acc, col) => acc + (col.tasks?.length || 0),
        0
    );

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {project.name}
                    </h3>
                    {project.description && (
                        <p className="text-sm text-gray-500 line-clamp-2">
                            {project.description}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{project.members.length} membres</span>
                </div>
                <div className="flex items-center gap-1">
                    <Columns3 className="w-4 h-4" />
                    <span>{project.columns.length} colonnes</span>
                </div>
                <div className="flex items-center gap-1">
                    <span>📋 {totalTasks} tâches</span>
                </div>
            </div>

            <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">
          Créé le {formatDate(project.createdAt)}
        </span>
                <Button
                    size="sm"
                    onClick={() => navigate(`/project/${project.id}`)}
                >
                    Ouvrir
                </Button>
            </div>
        </div>
    );
}