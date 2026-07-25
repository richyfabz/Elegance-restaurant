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
  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  openItemDetail: (item) => set({ itemDetail: item }),
  closeItemDetail: () => set({ itemDetail: null }),
  openCartDrawer: () => set({ cartDrawerOpen: true }),
  closeCartDrawer: () => set({ cartDrawerOpen: false }),
}));
