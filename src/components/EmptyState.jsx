import { LuInbox } from 'react-icons/lu';

export default function EmptyState({
  title = 'No data found',
  message = 'Try adjusting your filters or add a new transaction.',
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <LuInbox />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
