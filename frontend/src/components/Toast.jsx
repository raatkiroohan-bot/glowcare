import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function Toast() {
  const { toast, setToast } = useCart();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast, setToast]);

  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-ink text-ivory px-5 py-3 rounded-full shadow-lg text-sm">
      <CheckCircle2 className="w-4 h-4 text-sage" />
      <span>{toast.message}</span>
    </div>
  );
}
