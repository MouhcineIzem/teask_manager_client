import { Draggable } from '@hello-pangea/dnd';
import { Calendar, MessageSquare, User } from 'lucide-react';
import { Task } from '../../types';
import { formatDate, getPriorityColor, getPriorityLabel } from '../../lib/utils';
import Badge from '../ui/Badge';

interface TaskCardProps {
    task: Task;
    index: number;
    onClick: () => void;
}

export default function TaskCard({ task, index, onClick }: TaskCardProps) {
    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={onClick}
                    className={`bg-white rounded-lg border border-gray-200 p-3 mb-2 cursor-pointer hover:shadow-md transition-shadow ${
                        snapshot.isDragging ? 'shadow-lg rotate-2' : ''
                    }`}
                >
                    {/* Title */}
                    <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
                        {task.title}
                    </h4>

                    {/* Tags */}
                    {task.tags && task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                            {task.tags.map((taskTag) => (
                                <Badge
                                    key={taskTag.tag.id}
                                    className="text-xs"
                                    style={{
                                        backgroundColor: taskTag.tag.color + '20',
                                        color: taskTag.tag.color,
                                        border: `1px solid ${taskTag.tag.color}40`,
                                    }}
                                >
                                    {taskTag.tag.name}
                                </Badge>
                            ))}
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-2">
                            {/* Priority */}
                            <Badge className={getPriorityColor(task.priority)}>
                                {getPriorityLabel(task.priority)}
                            </Badge>

                            {/* Comments count */}
                            {task._count && task._count.comments > 0 && (
                                <div className="flex items-center gap-1">
                                    <MessageSquare className="w-3 h-3" />
                                    <span>{task._count.comments}</span>
                                </div>
                            )}

                            {/* Due date */}
                            {task.dueDate && (
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    <span>{formatDate(task.dueDate)}</span>
                                </div>
                            )}
                        </div>

                        {/* Assignee */}
                        {task.assignee && (
                            <div className="flex items-center gap-1">
                                {task.assignee.avatar ? (
                                    <img
                                        src={task.assignee.avatar}
                                        alt={task.assignee.name}
                                        className="w-5 h-5 rounded-full"
                                    />
                                ) : (
                                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                                        <User className="w-3 h-3 text-primary" />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Draggable>
    );
}