export default function Loading() {
  return (
    <div className="min-h-screen bg-cream animate-pulse">
      <div className="h-16 md:h-20 bg-cream-dark" />
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="h-12 bg-cream-dark rounded-lg w-1/3 mx-auto mb-4" />
        <div className="h-6 bg-cream-dark rounded w-1/2 mx-auto mb-16" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3].map(i => (<div key={i} className="rounded-xl bg-cream-dark h-80" />))}
        </div>
      </div>
    </div>
  );
}
