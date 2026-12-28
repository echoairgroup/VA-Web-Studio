export default function AdminLoading() {
  return (
    <section className="admin-loading container" aria-live="polite" aria-busy="true">
      <span className="eyebrow">Private administration</span>
      <h1>Loading enquiries</h1>
      <p>Retrieving the latest project information.</p>
      <div className="page-loading__track"><span /></div>
    </section>
  );
}