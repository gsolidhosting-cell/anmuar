"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem, VinylRecord } from "@/types/anmuar";
import { calculateShippingCents, SHIPPING_OPTIONS } from "@/lib/format";

const STORAGE_KEY = "anmuar_cart_v1";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  shippingOptionId: string;
  selectedRecord: VinylRecord | null;
  itemCount: number;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  hasPhysicalItems: boolean;
  openCart: () => void;
  closeCart: () => void;
  setShippingOptionId: (id: string) => void;
  addRecord: (record: VinylRecord) => void;
  updateQuantity: (inventoryId: string, delta: number) => void;
  removeItem: (inventoryId: string) => void;
  clearCart: () => void;
  openRecordDrawer: (record: VinylRecord) => void;
  closeRecordDrawer: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [shippingOptionId, setShippingOptionId] = useState(SHIPPING_OPTIONS[0].id);
  const [selectedRecord, setSelectedRecord] = useState<VinylRecord | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted cart
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  const openCart = useCallback(() => {
    setSelectedRecord(null);
    setIsOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsOpen(false), []);

  const openRecordDrawer = useCallback((record: VinylRecord) => {
    setIsOpen(false);
    setSelectedRecord(record);
  }, []);

  const closeRecordDrawer = useCallback(() => setSelectedRecord(null), []);

  const addRecord = useCallback((record: VinylRecord) => {
    const available = Math.max(
      0,
      record.inventory.stockQty - record.inventory.reservedQty
    );
    if (record.inventory.status === "sold_out" || available <= 0) return;

    setItems((prev) => {
      const existing = prev.find(
        (i) => i.inventoryId === record.inventory.inventoryId
      );
      if (existing) {
        return prev.map((i) =>
          i.inventoryId === record.inventory.inventoryId
            ? { ...i, quantity: Math.min(i.quantity + 1, Math.min(10, available)) }
            : i
        );
      }
      return [
        ...prev,
        {
          inventoryId: record.inventory.inventoryId,
          sanityRecordId: record.id,
          sku: record.sku,
          catalogNumber: record.catalogNumber,
          title: record.title,
          artist: record.artist,
          formatLabel: record.formatLabel,
          coverUrl: record.coverUrl,
          accentColor: record.accentColor,
          unitPriceCents: record.inventory.priceCents,
          currency: record.inventory.currency,
          quantity: 1,
          maxStock: Math.min(10, available),
        },
      ];
    });
    setSelectedRecord(null);
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((inventoryId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.inventoryId !== inventoryId) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: Math.min(nextQty, item.maxStock) };
        })
        .filter((x): x is CartItem => x !== null)
    );
  }, []);

  const removeItem = useCallback((inventoryId: string) => {
    setItems((prev) => prev.filter((i) => i.inventoryId !== inventoryId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalCents = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0),
    [items]
  );

  const hasPhysicalItems = useMemo(
    () => items.some((i) => !i.sku.endsWith("-DGTL")),
    [items]
  );

  const shippingCents = useMemo(
    () => calculateShippingCents(subtotalCents, shippingOptionId, hasPhysicalItems),
    [subtotalCents, shippingOptionId, hasPhysicalItems]
  );

  const totalCents = subtotalCents + shippingCents;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        shippingOptionId,
        selectedRecord,
        itemCount,
        subtotalCents,
        shippingCents,
        totalCents,
        hasPhysicalItems,
        openCart,
        closeCart,
        setShippingOptionId,
        addRecord,
        updateQuantity,
        removeItem,
        clearCart,
        openRecordDrawer,
        closeRecordDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
