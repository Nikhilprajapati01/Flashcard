export default function ErrorBox({ msg }) {
  if (!msg) return null;
  return <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-sm">{msg}</div>;
}