import { create } from 'zustand';
import type { MenuItem } from '@/types/menu';

type UiState = {
  mobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
  itemDetail: MenuItem | null;
  openItemDetail: (item: MenuItem) => void;
  closeItemDetail: () => void;
  cartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
};

export const useUiState = create<UiState>((set) => ({
  mobileMenuOpen: false,
  itemDetail: null,
  cartDrawerOpen: false,
  openMobileMenu: () => set({ mobileMenuOpen: true, cartDrawerOpen: false, itemDetail: null }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleMobileMenu: () =>
    set((state) => ({
      mobileMenuOpen: !state.mobileMenuOpen,
      cartDrawerOpen: state.mobileMenuOpen ? state.cartDrawerOpen : false,
      itemDetail: state.mobileMenuOpen ? state.itemDetail : null,
    })),
  openItemDetail: (item) => set({ itemDetail: item, cartDrawerOpen: false, mobileMenuOpen: false }),
  closeItemDetail: () => set({ itemDetail: null }),
  openCartDrawer: () => set({ cartDrawerOpen: true, mobileMenuOpen: false, itemDetail: null }),
  closeCartDrawer: () => set({ cartDrawerOpen: false }),
}));
