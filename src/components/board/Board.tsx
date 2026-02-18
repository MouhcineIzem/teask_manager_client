import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Project } from '../../types';
import { taskService } from '../../services/task.service';
import Column from './Column';
import AddColumnButton from "./AddColumnButton.tsx";

interface BoardProps {
    project: Project;
    onTaskClick: (taskId: string) => void;
}

export default function Board({ project, onTaskClick }: BoardProps) {
    const queryClient = useQueryClient();

    const moveMutation = useMutation({
        mutationFn: ({ taskId, columnId, order }: any) =>
            taskService.move(taskId, { columnId, order }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['project', project.id] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error || 'Erreur lors du déplacement');
            queryClient.invalidateQueries({ queryKey: ['project', project.id] });
        },
    });

    const handleDragEnd = (result: DropResult) => {
        const { source, destination, draggableId } = result;

        // Pas de destination
        if (!destination) return;

        // Même position
        if (
            source.droppableId === destination.droppableId &&
            source.index === destination.index
        ) {
            return;
        }

        // Optimistic update
        const newColumns = [...project.columns];
        const sourceColumn = newColumns.find((col) => col.id === source.droppableId);
        const destColumn = newColumns.find((col) => col.id === destination.droppableId);

        if (!sourceColumn || !destColumn) return;

        // Retirer la tâche de la colonne source
        const [movedTask] = sourceColumn.tasks.splice(source.index, 1);

        // Ajouter la tâche à la colonne destination
        destColumn.tasks.splice(destination.index, 0, movedTask);

        // Mettre à jour l'ordre des tâches
        destColumn.tasks.forEach((task, index) => {
            task.order = index;
        });

        // Update cache immédiatement (optimistic)
        queryClient.setQueryData(['project', project.id], {
            ...project,
            columns: newColumns,
        });

        // Appeler l'API
        moveMutation.mutate({
            taskId: draggableId,
            columnId: destination.droppableId,
            order: destination.index,
        });
    };

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex gap-4 overflow-x-auto pb-4">
                {project.columns
                    .sort((a, b) => a.order - b.order)
                    .map((column) => (
                        <Column
                            key={column.id}
                            column={column}
                            onTaskClick={onTaskClick}
                        />
                    ))}
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4">
                {project.columns
                    .sort((a, b) => a.order - b.order)
                    .map((column) => (
                        <Column
                            key={column.id}
                            column={column}
                            onTaskClick={onTaskClick}
                        />
                    ))}

                {/* Ajouter ce composant */}
                <AddColumnButton projectId={project.id} />
            </div>
        </DragDropContext>
    );
}