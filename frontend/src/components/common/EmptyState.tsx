export const EmptyState = ({ title, action }: { title: string; action?: React.ReactNode }) => (
  <div className="empty-state">
    <div className="empty-glyph">∅</div>
    <h3>{title}</h3>
    {action}
  </div>
);
