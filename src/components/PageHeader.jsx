// Her sayfanın başlığı, kısa açıklaması ve sağdaki işlem düğmeleri.
export default function PageHeader({ title, description, children }) {
  return (
    <div className="page-header">
      <div>
        <h2>{title}</h2>
        {description && <p className="page-description">{description}</p>}
      </div>
      {children && <div className="page-actions">{children}</div>}
    </div>
  );
}
