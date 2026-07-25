import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import type { CartLine, CartState, MenuItem } from '@/types/menu';
import { getMenuItemById, currencyFormatter } from '@/data/menu';
import { useUiState } from '@/state/ui';

const STORAGE_KEY = 'elegance-cart-v1';

type CartContextValue = {
  lines: CartLine[];
  orderMethod: 'pickup' | 'delivery';
  branchId: string;
  preferredDate: string;
  preferredTime: string;
  deliveryAddress: string;
  landmark: string;
  specialInstructions: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  formattedSubtotal: string;
  formattedDeliveryFee: string;
  formattedTotal: string;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  setOrderMethod: (method: 'pickup' | 'delivery') => void;
  setBranchId: (branchId: string) => void;
  setPreferredDate: (preferredDate: string) => void;
  setPreferredTime: (preferredTime: string) => void;
  setDeliveryAddress: (deliveryAddress: string) => void;
  setLandmark: (landmark: string) => void;
  setSpecialInstructions: (specialInstructions: string) => void;
  clearCart: () => void;
  hydrateFromForm: (state: Partial<CartState>) => void;
  itemCount: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const emptyState: CartState = {
  lines: [],
  orderMethod: 'pickup',
  branchId: 'victoria-island',
  preferredDate: '',
  preferredTime: '',
  deliveryAddress: '',
  landmark: '',
  specialInstructions: '',
};

const readStorage = (): CartState => {
  if (typeof window === 'undefined') {
    return emptyState;
  }

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (!value) {
      return emptyState;
    }
    const parsed = JSON.parse(value) as Partial<CartState>;
    return {
      ...emptyState,
      ...parsed,
      lines: Array.isArray(parsed.lines)
        ? parsed.lines.filter((line): line is CartLine => Boolean(line?.itemId && line?.quantity > 0))
        : [],
    };
  } catch {
    return emptyState;
  }
};

export function CartProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<CartState>(readStorage);
  const closeCartDrawer = useUiState().closeCartDrawer;

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const update = (patch: Partial<CartState> | ((current: CartState) => CartState)) => {
    setState((current) => (typeof patch === 'function' ? patch(current) : { ...current, ...patch }));
  };

  const addItem = (item: MenuItem) => {
    update((current) => {
      const existing = current.lines.find((line) => line.itemId === item.id);
      if (existing) {
        return {
          ...current,
          lines: current.lines.map((line) =>
            line.itemId === item.id ? { ...line, quantity: line.quantity + 1 } : line,
          ),
        };
      }
      return { ...current, lines: [...current.lines, { itemId: item.id, quantity: 1 }] };
    });
  };

  const removeItem = (itemId: string) => {
    update((current) => ({ ...current, lines: current.lines.filter((line) => line.itemId !== itemId) }));
  };

  const increaseQuantity = (itemId: string) => {
    update((current) => ({
      ...current,
      lines: current.lines.map((line) => (line.itemId === itemId ? { ...line, quantity: line.quantity + 1 } : line)),
    }));
  };

  const decreaseQuantity = (itemId: string) => {
    update((current) => ({
      ...current,
      lines: current.lines
        .map((line) => (line.itemId === itemId ? { ...line, quantity: Math.max(1, line.quantity - 1) } : line))
        .filter((line) => line.quantity > 0),
    }));
  };

  const subtotal = useMemo(
    () =>
      state.lines.reduce((sum, line) => {
        const item = getMenuItemById(line.itemId);
        return sum + (item ? item.price * line.quantity : 0);
      }, 0),
    [state.lines],
  );

  const deliveryFee = state.orderMethod === 'delivery' && state.lines.length > 0 ? 2500 : 0;
  const total = subtotal + deliveryFee;

  const value: CartContextValue = {
    ...state,
    subtotal,
    deliveryFee,
    total,
    formattedSubtotal: currencyFormatter.format(subtotal),
    formattedDeliveryFee: currencyFormatter.format(deliveryFee),
    formattedTotal: currencyFormatter.format(total),
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    setOrderMethod: (orderMethod) => update({ orderMethod }),
    setBranchId: (branchId) => update({ branchId }),
    setPreferredDate: (preferredDate) => update({ preferredDate }),
    setPreferredTime: (preferredTime) => update({ preferredTime }),
    setDeliveryAddress: (deliveryAddress) => update({ deliveryAddress }),
    setLandmark: (landmark) => update({ landmark }),
    setSpecialInstructions: (specialInstructions) => update({ specialInstructions }),
    hydrateFromForm: (patch) => update((current) => ({ ...current, ...patch })),
    clearCart: () => {
      setState(emptyState);
      closeCartDrawer();
    },
    itemCount: state.lines.reduce((count, line) => count + line.quantity, 0),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
