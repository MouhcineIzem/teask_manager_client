import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { columnService } from '../../services/column.service';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface AddColumnButtonProps {
    projectId: string;
}

export default function AddColumnButton({ projectId }: AddColumnButtonProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [name, setName] = useState('');
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: columnService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['project', projectId] });
            toast.success('Colonne créée !');
            setIsAdding(false);
            setName('');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error || 'Erreur');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        createMutation.mutate({ name, projectId });
    };

    if (isAdding) {
        return (
            <div className="bg-gray-100 rounded-lg p-4 w-80 flex-shrink-0">
                <form onSubmit={handleSubmit}>
                    <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nom de la colonne"
                        autoFocus
                        className="mb-2"
                    />
                    <div className="flex gap-2">
                        <Button type="submit" size="sm" disabled={createMutation.isPending}>
                            Ajouter
                        </Button>
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                                setIsAdding(false);
                                setName('');
                            }}
                        >
                            Annuler
                        </Button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <button
            onClick={() => setIsAdding(true)}
            className="bg-gray-100 hover:bg-gray-200 rounded-lg p-4 w-80 flex-shrink-0 flex items-center justify-center gap-2 text-gray-600 transition-colors"
        >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Ajouter une colonne</span>
        </button>
    );
}