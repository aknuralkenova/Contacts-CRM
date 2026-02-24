import type { ContactStatus } from '../types/contact';

type Props = {
  search: string;
  onSearchChange: (value: string) => void;
  status: 'all' | ContactStatus;
  onStatusChange: (value: 'all' | ContactStatus) => void;
};

export default function Filters({ search, onSearchChange, status, onStatusChange }: Props) {
  return (
    <div className="row g-2 align-items-center mb-3">
      <div className="col-12 col-md-8">
        <input
          className="form-control"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="col-12 col-md-4">
        <select
          className="form-select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value as 'all' | ContactStatus)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
    </div>
  );
}
