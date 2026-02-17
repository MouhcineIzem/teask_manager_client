import { useState } from 'react';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { projectService } from "../../services/project.service.ts";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "../ui/Dialog.tsx";
import Button from "../ui/Button.tsx";
import Input from '../ui/Input.tsx';
import Label from '../ui/Label.tsx';
import Textarea from "../ui/Textarea.tsx";


interface CreateProjectDialogProps {
    open: boolean,
    onOpenChange: (open: boolean) => void;
}

export default function CreateProjectDialog({
    open,
    onOpenChange,
    }: CreateProjectDialogProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const queryClient = useQueryClient();

    const createMutaion = useMutation({
        mutationFn:projectService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            toast.success('Project créé avec succès !');
            onOpenChange(false);
            setName('');
            setDescription('');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error || 'Erreur lors de la création');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            toast.error('Le nom du project est requis');
            return;
        }
        createMutaion.mutate({ name, description });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Créer un nouveau projet</DialogTitle>
                        <DialogDescription>
                            Ajoutez un nouveeau project pour organiser vos tâches
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 my-4">
                        <div>
                            <Label htmlFor="name">Nom du projet</Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ex: Site E-commerce"
                                required
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="desription"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Décrivez votre projet"
                                className="mt-1"
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Décrivez votre projet..."
                                className="mt-1"
                                rows={3}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Annuler
                        </Button>
                        <Button type="submit" disabled={createMutaion.isPending}>
                            {createMutaion.isPending ? 'Création...' : 'Créer le projet'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}