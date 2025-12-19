import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal, ModalFooter } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { leadFormSchema, type LeadFormSchema } from '../../lib/validations';
import { useCreateLead } from './hooks/useLeads';
import { useUIStore } from '../../store/uiStore';

const statusOptions = [
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'converted', label: 'Converted' },
    { value: 'lost', label: 'Lost' },
];

const sourceOptions = [
    { value: 'facebook_form', label: 'Facebook Form' },
    { value: 'messenger', label: 'Messenger' },
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'manual', label: 'Manual Entry' },
];

export function AddLeadModal() {
    const { addLeadModalOpen, closeAddLeadModal } = useUIStore();
    const createLead = useCreateLead();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<LeadFormSchema>({
        resolver: zodResolver(leadFormSchema),
        defaultValues: {
            name: '',
            phone: '',
            status: 'new',
            source: 'manual',
            sale_amount: undefined,
            notes: '',
        },
    });

    const onSubmit = async (data: LeadFormSchema) => {
        try {
            await createLead.mutateAsync({
                name: data.name,
                phone: data.phone,
                status: data.status,
                source: data.source,
                sale_amount: data.sale_amount ?? undefined,
                notes: data.notes ?? undefined,
            });
            reset();
            closeAddLeadModal();
        } catch (error) {
            console.error('Failed to create lead:', error);
        }
    };

    const handleClose = () => {
        reset();
        closeAddLeadModal();
    };

    return (
        <Modal isOpen={addLeadModalOpen} onClose={handleClose} title="Add New Lead" size="lg">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-4">
                    <Input
                        label="Name"
                        placeholder="Enter lead name"
                        error={errors.name?.message}
                        {...register('name')}
                    />

                    <Input
                        label="Phone"
                        placeholder="01XXXXXXXXX"
                        hint="Bangladesh phone number (e.g., 01712345678)"
                        error={errors.phone?.message}
                        {...register('phone')}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Select
                            label="Status"
                            options={statusOptions}
                            error={errors.status?.message}
                            {...register('status')}
                        />

                        <Select
                            label="Source"
                            options={sourceOptions}
                            error={errors.source?.message}
                            {...register('source')}
                        />
                    </div>

                    <Input
                        label="Sale Amount (৳)"
                        type="number"
                        placeholder="0.00"
                        error={errors.sale_amount?.message}
                        {...register('sale_amount', { valueAsNumber: true })}
                    />

                    <div className="w-full">
                        <label className="block text-sm font-medium text-brand-text mb-1.5">
                            Notes
                        </label>
                        <textarea
                            className="w-full px-3 py-2 text-sm border border-brand-border rounded-md bg-white text-brand-text placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all duration-200 resize-none"
                            rows={3}
                            placeholder="Add any notes about this lead..."
                            {...register('notes')}
                        />
                        {errors.notes?.message && (
                            <p className="mt-1 text-xs text-status-lost">{errors.notes.message}</p>
                        )}
                    </div>
                </div>

                <ModalFooter>
                    <Button type="button" variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button type="submit" loading={isSubmitting || createLead.isPending}>
                        Add Lead
                    </Button>
                </ModalFooter>
            </form>
        </Modal>
    );
}
