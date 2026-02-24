import type { Contact } from '../types/contact';

type Props = {
  contacts: Contact[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  deletingId: string | null;
};

export default function ContactsTable({ contacts, onEdit, onDelete, deletingId }: Props) {
  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead>
          <tr>
            <th style={{ width: '18%' }}>Name</th>
            <th style={{ width: '20%' }}>Email</th>
            <th style={{ width: '15%' }}>Phone</th>
            <th style={{ width: '17%' }}>Company</th>
            <th style={{ width: '10%' }}>Status</th>
            <th style={{ width: '20%' }} className="text-end">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {contacts.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center py-4">
                No contacts found.
              </td>
            </tr>
          ) : (
            contacts.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.company ?? '-'}</td>
                <td>
                  <span
                    className={`badge ${c.status === 'active' ? 'text-bg-success' : 'text-bg-secondary'}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="text-end">
                  <div className="btn-group">
                    <button className="btn btn-outline-primary btn-sm" onClick={() => onEdit(c.id)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => onDelete(c.id)}
                      disabled={deletingId === c.id}
                    >
                      {deletingId === c.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
