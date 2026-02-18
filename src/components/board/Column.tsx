import { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import { Column as ColumnType } from '../../types';
import TaskCard from './TaskCard';
import Button from '../ui/Button';
import CreateTaskDialog from './CreateTaskDialog';

interface ColumnProps {
    column: ColumnType;
    onTaskClick: (taskId: string) => void;
}

export default function Column({ column, onTaskClick }: ColumnProps) {
    const [createTaskOpen, setCreateTaskOpen] = useState(false);

    return (
        <>
            <div className="bg-gray-100 rounded-lg p-4 w-80 flex-shrink-0">
                {/* Column Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{column.name}</h3>
                        <span className="text-xs text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">
              {column.tasks?.length || 0}
            </span>
                    </div>
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setCreateTaskOpen(true)}
                        className="h-8 w-8 p-0"
                    >
                        <Plus className="w-4 h-4" />
                    </Button>
                </div>

                {/* Droppable Area */}
                <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                        <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className={`min-h-[200px] ${
                                snapshot.isDraggingOver ? 'bg-blue-50 rounded-lg' : ''
                            }`}
                        >
                            {column.tasks && column.tasks.length > 0 ? (
                                column.tasks.map((task, index) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        index={index}
                                        onClick={() => onTaskClick(task.id)}
                                    />
                                ))
                            ) : (
                                <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                                    Aucune tâche
                                </div>
                            )}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </div>

            <CreateTaskDialog
                open={createTaskOpen}
                onOpenChange={setCreateTaskOpen}
                columnId={column.id}
            />
        </>
    );
}