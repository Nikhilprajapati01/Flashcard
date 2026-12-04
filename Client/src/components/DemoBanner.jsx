export default function DemoBanner() {
  const isDemo = localStorage.getItem('isDemo') === 'true';
  if (!isDemo) return null;
  return <div className="card !bg-yellow-50 border border-yellow-200 mb-4 text-sm">Demo - 10 min left • Demo data sirf is device pe rahega</div>;
}