import PropertyMap from './PropertyMap';

export default function MapModal({ isOpen, onClose, hotel }: { isOpen: boolean, onClose: () => void, hotel: string | null }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/50">
      <div className="bg-white dark:bg-obsidian border border-slate-700 p-6 rounded-3xl shadow-2xl max-w-2xl w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Property Map: {hotel || "Select a Hotel"}</h2>
          <button onClick={onClose} className="p-2 bg-slate-200 dark:bg-slate-700 rounded-full">✕</button>
        </div>
        <PropertyMap />
      </div>
    </div>
  );
}