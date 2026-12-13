import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkoutDone, setCheckoutDone] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutDone(true);
    setTimeout(() => {
      onClearCart();
      setCheckoutDone(false);
      onClose();
    }, 2600);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#121217] border-l border-[#D4AF37]/30 h-full flex flex-col justify-between shadow-2xl text-white">
        <div className="p-4 px-6 bg-[#D4AF37] text-[#09090B] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ClubCrest size={28} />
            <h3 className="font-athletic text-xl font-black uppercase tracking-wide">
              Club Store Bag ({items.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#09090B]/80 hover:text-[#09090B] rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {checkoutDone ? (
            <div className="py-16 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-athletic text-2xl font-black uppercase text-white">
                Order Confirmed!
              </h4>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                Thank you for supporting Bezbets FC. Your official club kit order is being prepared.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-neutral-600 mx-auto" />
              <div className="font-athletic text-xl font-bold uppercase text-neutral-400">
                Your Bag is Empty
              </div>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Personalize your Black &amp; Gold away shirt or add matchday merchandise.
              </p>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={index}
                className="p-4 bg-[#0B0B0F] rounded-xl border border-white/10 flex gap-4 items-center justify-between"
              >
                <div className="w-16 h-16 rounded-lg bg-[#1A1A22] overflow-hidden shrink-0 border border-white/10">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h5 className="font-athletic text-base font-bold uppercase text-white truncate">
                    {item.product.name}
                  </h5>
                  <div className="text-xs text-neutral-400">
                    Size: <strong className="text-white">{item.size}</strong> · Qty: {item.quantity}
                  </div>
                  {item.customName && (
                    <div className="text-[11px] text-[#F5C542] font-bold mt-0.5">
                      Print: #{item.customNumber} {item.customName}
                    </div>
                  )}
                  <div className="font-athletic text-base font-black text-white mt-1 tabular-nums">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={() => onRemoveItem(index)}
                  className="p-2 text-neutral-400 hover:text-[#F5C542] transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !checkoutDone && (
          <div className="p-6 bg-[#0B0B0F] border-t border-white/10 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Subtotal
              </span>
              <span className="font-athletic text-2xl font-black text-[#F5C542] tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] font-black text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              Complete Order
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
