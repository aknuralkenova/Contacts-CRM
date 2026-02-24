import { useEffect, useRef, useState } from 'react';
import ContactsTable from './components/ContactsTable';
import ContactForm from './components/ContactForm';
import type { Contact, ContactCreateInput } from './types/contact';
import {
  createContact,
  deleteContact,
  getContactById,
  getContacts,
  updateContact,
} from './api/contactsApi';

export default function App() {
  // One-screen SPA without React Router:
  // Form is opened/closed on the SAME page (no navigation), table always stays visible.
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const formAnchorRef = useRef<HTMLDivElement | null>(null);

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const scrollToForm = () => {
    // small delay to ensure DOM is updated
    setTimeout(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  async function loadContacts() {
    setLoading(true);
    setError(null);
    try {
      const data = await getContacts();
      setContacts(data);
    } catch {
      setError('Failed to load contacts. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadContacts();
  }, []);

  const openCreate = () => {
    setFormMode('create');
    setSelectedContact(null);
    setIsFormOpen(true);
    scrollToForm();
  };

  const openEdit = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getContactById(id);
      setSelectedContact(data);
      setFormMode('edit');
      setIsFormOpen(true);
      scrollToForm();
    } catch {
      setError('Failed to load contact for editing.');
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id: string) => {
    const ok = confirm('Delete this contact?');
    if (!ok) return;

    setDeletingId(id);
    setError(null);
    try {
      await deleteContact(id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError('Failed to delete contact.');
    } finally {
      setDeletingId(null);
    }
  };

  const onSave = async (payload: ContactCreateInput | (Pick<Contact, 'id'> & ContactCreateInput)) => {
    setIsSaving(true);
    setError(null);
    try {
      if ('id' in payload) {
        const updated = await updateContact({ id: payload.id, ...payload });
        setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      } else {
        const created = await createContact(payload);
        setContacts((prev) => [created, ...prev]);
      }

      // Close form on the same page (table stays visible anyway)
      setIsFormOpen(false);
      setSelectedContact(null);
      setFormMode('create');
    } catch {
      setError('Failed to save contact.');
    } finally {
      setIsSaving(false);
    }
  };

  const cancelForm = () => {
    setIsFormOpen(false);
    setSelectedContact(null);
    setFormMode('create');
  };

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="m-0">Contacts CRM</h3>

        <button
          className="btn btn-primary"
          onClick={() => {
            if (isFormOpen && formMode === 'create') {
              cancelForm();
            } else {
              openCreate();
            }
          }}
        >
          {isFormOpen && formMode === 'create' ? 'Close Form' : 'Add Contact'}
        </button>
      </div>

      {/* Show API errors (helps understand when JSON Server is not running) */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
          <div className="small mt-1">
            Tip: make sure the API is running on <code>http://localhost:3000</code> (run <code>npm run api</code>).
          </div>
        </div>
      )}

      {/* 2) Collapsible form on the same page */}
      <div ref={formAnchorRef} className="mb-3">
        {isFormOpen && (
          <ContactForm
            mode={formMode}
            initial={selectedContact}
            onSave={onSave}
            onCancel={cancelForm}
            isSaving={isSaving}
          />
        )}
      </div>

      {loading && (
        <div className="d-flex align-items-center gap-2 mb-3">
          <div className="spinner-border" role="status" aria-label="Loading" />
          <div>Loading...</div>
        </div>
      )}

      {/* 3) Contacts table */}
      <ContactsTable contacts={contacts} onEdit={openEdit} onDelete={onDelete} deletingId={deletingId} />
    </div>
  );
}
