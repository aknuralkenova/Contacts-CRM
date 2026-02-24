import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Contact, ContactCreateInput, ContactStatus } from '../types/contact';

const phoneRegex = /^\+?\d{10,15}$/;

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z
    .string()
    .regex(phoneRegex, "Phone must be 10–15 digits, optionally starting with '+'"),
  company: z.string().optional(),
  status: z.enum(['active', 'inactive']),
  notes: z
    .string()
    .max(200, 'Notes must be at most 200 characters')
    .optional()
    .or(z.literal('')),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  mode: 'create' | 'edit';
  initial?: Contact | null;
  onSave: (payload: ContactCreateInput | (Pick<Contact, 'id'> & ContactCreateInput)) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
};

export default function ContactForm({ mode, initial, onSave, onCancel, isSaving }: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid, isSubmitting },
  } = useForm<FormValues>({
    mode: 'onChange',
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      status: 'active',
      notes: '',
    },
  });

  useEffect(() => {
    if (mode === 'edit' && initial) {
      setValue('name', initial.name);
      setValue('email', initial.email);
      setValue('phone', initial.phone);
      setValue('company', initial.company ?? '');
      setValue('status', initial.status as ContactStatus);
      setValue('notes', initial.notes ?? '');
    }
  }, [mode, initial, setValue]);

  const submit = async (values: FormValues) => {
    const payloadBase: ContactCreateInput = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.company?.trim() || undefined,
      status: values.status,
      notes: values.notes?.trim() || undefined,
    };

    if (mode === 'create') {
      await onSave(payloadBase);
      return;
    }

    if (!initial) return;
    await onSave({ id: initial.id, ...payloadBase });
  };

  const disabled = !isValid || isSubmitting || isSaving;

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title mb-3">{mode === 'create' ? 'Add Contact' : 'Edit Contact'}</h5>

        <form onSubmit={handleSubmit(submit)} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label">Name *</label>
              <input className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register('name')} />
              {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">Email *</label>
              <input className={`form-control ${errors.email ? 'is-invalid' : ''}`} {...register('email')} />
              {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">Phone *</label>
              <input className={`form-control ${errors.phone ? 'is-invalid' : ''}`} {...register('phone')} />
              {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">Company</label>
              <input className={`form-control ${errors.company ? 'is-invalid' : ''}`} {...register('company')} />
              {errors.company && <div className="invalid-feedback">{errors.company.message}</div>}
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">Status</label>
              <select className={`form-select ${errors.status ? 'is-invalid' : ''}`} {...register('status')}>
                <option value="active">active</option>
                <option value="inactive">inactive</option>
              </select>
              {errors.status && <div className="invalid-feedback">{errors.status.message}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Notes</label>
              <textarea
                className={`form-control ${errors.notes ? 'is-invalid' : ''}`}
                rows={3}
                {...register('notes')}
              />
              {errors.notes && <div className="invalid-feedback">{errors.notes.message}</div>}
              <div className="form-text">Max 200 characters.</div>
            </div>

            <div className="col-12 d-flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={disabled}>
                {isSaving || isSubmitting ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancel}
                disabled={isSaving || isSubmitting}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
