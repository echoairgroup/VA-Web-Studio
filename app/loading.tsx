export default function Loading() {
  return (
    <section className="page-loading" aria-live="polite" aria-busy="true">
      <div className="page-loading__mark" aria-hidden="true"><span>VA</span></div>
      <p className="mono">Preparing the next page</p>
      <div className="page-loading__track"><span /></div>
    </section>
  );
}