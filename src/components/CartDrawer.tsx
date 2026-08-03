import React, { useState } from 'react';
import { CartItem } from '../types';
import { ShoppingBag, X, Trash2, Plus, Minus, CheckCircle2, Clock, MapPin, Truck, Store, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'jazzcash' | 'card'>('cod');
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.dish.pricePKR * item.quantity, 0);
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 150 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !customerName || !customerPhone) return;

    const orderDetails = {
      orderId: `WM-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      name: customerName,
      phone: customerPhone,
      address: deliveryAddress,
      orderType,
      items: [...cart],
      totalPKR: grandTotal,
      estimatedTime: orderType === 'delivery' ? '35 - 45 Mins' : '20 - 25 Mins',
    };

    setConfirmedOrder(orderDetails);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Slide-over Content */}
      <div className="relative w-full max-w-md h-full bg-stone-900 text-stone-100 shadow-2xl flex flex-col z-10 border-l border-amber-500/30 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif font-bold text-lg text-amber-200">Your Food Order</h3>
            <span className="text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full font-bold">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} Items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-800 text-stone-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Type Selector */}
        <div className="p-4 bg-stone-900 border-b border-stone-800 flex items-center gap-2">
          <button
            onClick={() => setOrderType('delivery')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              orderType === 'delivery'
                ? 'bg-amber-500 text-stone-950 shadow'
                : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Home Delivery (+Rs.150)</span>
          </button>

          <button
            onClick={() => setOrderType('pickup')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              orderType === 'pickup'
                ? 'bg-amber-500 text-stone-950 shadow'
                : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Takeaway Pickup</span>
          </button>
        </div>

        {/* Item List Container */}
        <div className="flex-grow overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-stone-400">
              <ShoppingBag className="w-16 h-16 mx-auto text-stone-700 mb-3" />
              <p className="font-serif font-bold text-lg text-amber-400">Your Cart is Empty</p>
              <p className="text-xs text-stone-500 mt-1">Add your favorite Karahi, Biryani, or BBQ dishes from our menu!</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.dish.id}
                className="p-3 rounded-2xl bg-stone-950 border border-stone-800 flex items-center gap-3"
              >
                <img
                  src={item.dish.image}
                  alt={item.dish.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-grow min-w-0">
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-stone-100 truncate">
                    {item.dish.name}
                  </h4>
                  <p className="text-xs text-amber-400 font-bold mt-0.5">
                    PKR {item.dish.pricePKR.toLocaleString()}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 p-1 rounded-xl">
                  <button
                    onClick={() => onUpdateQuantity(item.dish.id, -1)}
                    className="w-6 h-6 rounded-lg bg-stone-800 text-stone-300 flex items-center justify-center hover:bg-stone-700"
                  >
                    <Minus className="w-3 h-3" />
                  </button>

                  <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>

                  <button
                    onClick={() => onUpdateQuantity(item.dish.id, 1)}
                    className="w-6 h-6 rounded-lg bg-stone-800 text-amber-400 flex items-center justify-center hover:bg-stone-700"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => onRemoveItem(item.dish.id)}
                  className="text-stone-500 hover:text-rose-400 p-1"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Checkout Form & Summary Footer */}
        {cart.length > 0 && (
          <div className="p-5 bg-stone-950 border-t border-stone-800 space-y-4">
            <form onSubmit={handleCheckout} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name *"
                  className="px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {orderType === 'delivery' && (
                <input
                  type="text"
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Delivery Address in Multan *"
                  className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              )}

              {/* Payment Method Selector */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border ${
                    paymentMethod === 'cod' ? 'bg-amber-500 text-stone-950 border-amber-400' : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  Cash on Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('jazzcash')}
                  className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border ${
                    paymentMethod === 'jazzcash' ? 'bg-amber-500 text-stone-950 border-amber-400' : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  JazzCash / EasyPaisa
                </button>
              </div>

              {/* Bill Breakdown */}
              <div className="pt-2 border-t border-stone-800 text-xs space-y-1">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal:</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between text-stone-400">
                    <span>Delivery Fee:</span>
                    <span>PKR {deliveryFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-amber-300 pt-1 border-t border-stone-800">
                  <span>Total Amount:</span>
                  <span>PKR {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-stone-950 font-extrabold py-3 rounded-xl shadow-lg transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirm & Place Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

      </div>

      {/* Order Success Confirmation Popup */}
      {confirmedOrder && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-stone-900 text-white rounded-3xl border-2 border-amber-500/40 p-6 shadow-2xl relative text-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-2xl text-amber-400">Order Received!</h3>
            <p className="text-xs text-stone-400 mt-1">
              Order ID: <strong className="text-white">{confirmedOrder.orderId}</strong>
            </p>

            <div className="my-5 p-4 rounded-2xl bg-stone-950 border border-stone-800 text-xs space-y-2 text-left">
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Customer:</span>
                <span className="font-bold">{confirmedOrder.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Order Type:</span>
                <span className="capitalize text-amber-300 font-bold">{confirmedOrder.orderType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Estimated Time:</span>
                <span className="text-emerald-400 font-bold">{confirmedOrder.estimatedTime}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-400">Grand Total:</span>
                <span className="font-extrabold text-amber-400">PKR {confirmedOrder.totalPKR.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-[11px] text-stone-400 mb-6">
              Our kitchen team is now preparing your delicious meal fresh on fire!
            </p>

            <button
              onClick={() => {
                setConfirmedOrder(null);
                onClose();
              }}
              className="w-full bg-amber-500 text-stone-950 font-bold py-3 rounded-xl text-xs"
            >
              Back to Restaurant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
