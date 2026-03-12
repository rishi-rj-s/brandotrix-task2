"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { MAX_QUANTITY_PER_ITEM } from "@/lib/cart-service";
import ConfirmModal from "@/components/ConfirmModal";
import { toast } from "sonner";

type ConfirmActionType = "clear_cart" | "remove_item" | "decrement_to_zero" | null;

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const [confirmAction, setConfirmAction] = useState<ConfirmActionType>(null);
  const [pendingItemId, setPendingItemId] = useState<string | null>(null);

  const handleConfirm = () => {
    switch (confirmAction) {
      case "clear_cart":
        clearCart();
        toast.info("Cart cleared", {
          description: "All items have been removed from your cart.",
        });
        break;
      case "remove_item":
      case "decrement_to_zero":
        if (pendingItemId) {
          const itemName = cart.find((i) => i.id === pendingItemId)?.name;
          removeFromCart(pendingItemId);
          toast.success("Item removed", {
            description: `${itemName} has been removed from your cart.`,
          });
        }
        break;
    }
    setConfirmAction(null);
    setPendingItemId(null);
  };

  const handleCancel = () => {
    setConfirmAction(null);
    setPendingItemId(null);
  };

  const handleDecrement = (id: string, currentQty: number) => {
    if (currentQty === 1) {
      setPendingItemId(id);
      setConfirmAction("decrement_to_zero");
    } else {
      updateQuantity(id, currentQty - 1);
    }
  };

  const pendingItemName = pendingItemId
    ? cart.find((i) => i.id === pendingItemId)?.name
    : "";

  let modalTitle = "";
  let modalMsg = "";

  if (confirmAction === "clear_cart") {
    modalTitle = "Clear Cart";
    modalMsg = "Are you sure you want to remove all items from your cart?";
  } else if (confirmAction === "remove_item" || confirmAction === "decrement_to_zero") {
    modalTitle = "Remove Item";
    modalMsg = `Are you sure you want to remove "${pendingItemName}" from your cart?`;
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#272727] pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-2xl border border-[#EFFFFB]/10 bg-[#272727] p-12">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#272727]/50 overflow-hidden shadow-lg shadow-[#50D890]/10 border border-[#EFFFFB]/10">
              <Image
                src="/logo.png"
                alt="Greenergy Logo"
                width={80}
                height={80}
                className="object-cover h-full w-full"
              />
            </div>
            <h2 className="text-2xl font-bold text-[#EFFFFB] mb-2">
              Your cart is empty
            </h2>
            <p className="text-[#EFFFFB]/60 mb-8">
              Explore our green energy products and start building your
              sustainable future.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-[#50D890] px-6 py-3 text-sm font-semibold text-[#272727] transition-all hover:bg-[#4F98CA] hover:shadow-lg hover:shadow-[#50D890]/25"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Browse Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#060d09] pt-24 pb-16">
      <ConfirmModal
        isOpen={confirmAction !== null}
        title={modalTitle}
        message={modalMsg}
        confirmLabel="Remove"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#EFFFFB]">Shopping Cart</h1>
            <p className="mt-1 text-[#EFFFFB]/60">
              {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <button
            onClick={() => setConfirmAction("clear_cart")}
            className="rounded-lg border-[#4F98CA]/20 bg-[#4F98CA]/10 px-4 py-2 text-sm font-medium text-[#4F98CA] transition-all hover:bg-[#4F98CA]/20 hover:border-[#4F98CA]/30 cursor-pointer"
          >
            Clear Cart
          </button>
        </div>

        {/* Cart items */}
        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-[#EFFFFB]/10 bg-[#272727] p-4 transition-all hover:border-[#50D890]/20"
            >
              {/* Product image */}
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-[#EFFFFB]/5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2"
                  sizes="96px"
                />
              </div>

              {/* Product info */}
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.id}`}
                  className="text-base font-semibold text-[#EFFFFB] truncate hover:text-[#50D890] transition-colors"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-[#50D890] font-medium mt-0.5">
                  ${item.price.toLocaleString()} each
                </p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-xl border border-[#EFFFFB]/10 bg-[#272727]/50 text-[#EFFFFB]">
                  <button
                    id={`decrement-${item.id}`}
                    onClick={() => handleDecrement(item.id, item.quantity)}
                    className="flex h-9 w-9 items-center justify-center rounded-l-xl text-gray-400 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20 12H4"
                      />
                    </svg>
                  </button>
                  <span className="flex h-9 w-10 items-center justify-center text-sm font-semibold text-[#EFFFFB] border-x border-[#EFFFFB]/10">
                    {item.quantity}
                  </span>
                  <button
                    id={`increment-${item.id}`}
                    onClick={() => {
                      updateQuantity(item.id, item.quantity + 1);
                      toast.info("Quantity updated", {
                        description: `${item.name} quantity increased to ${item.quantity + 1}.`,
                      });
                    }}
                    disabled={item.quantity >= MAX_QUANTITY_PER_ITEM}
                    className={`flex h-9 w-9 items-center justify-center rounded-r-xl transition-colors ${
                      item.quantity >= MAX_QUANTITY_PER_ITEM
                        ? "text-gray-600 cursor-not-allowed"
                        : "text-gray-400 hover:bg-white/5 hover:text-white cursor-pointer"
                    }`}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                </div>
                {item.quantity >= MAX_QUANTITY_PER_ITEM && (
                  <span className="text-[11px] text-amber-400/80 font-medium whitespace-nowrap">
                    Max {MAX_QUANTITY_PER_ITEM}
                  </span>
                )}

                {/* Subtotal */}
                <span className="w-24 text-right text-base font-bold text-[#EFFFFB]">
                  ${(item.price * item.quantity).toLocaleString()}
                </span>

                {/* Remove button */}
                <button
                  id={`remove-${item.id}`}
                  onClick={() => {
                    setConfirmAction("remove_item");
                    setPendingItemId(item.id);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#EFFFFB]/40 transition-all hover:bg-[#4F98CA]/10 hover:text-[#4F98CA] cursor-pointer"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart summary */}
        <div className="rounded-2xl border border-[#EFFFFB]/10 bg-[#272727] p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[#EFFFFB]/60">Subtotal</span>
            <span className="text-lg font-semibold text-[#EFFFFB]">
              ${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-[#EFFFFB]/10">
            <span className="text-[#EFFFFB]/60">Shipping</span>
            <span className="text-sm font-medium text-[#50D890]">
              Free Shipping
            </span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <span className="text-xl font-bold text-[#EFFFFB]">Total</span>
            <span className="text-2xl font-bold text-[#50D890]">
              ${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <button className="w-full rounded-xl bg-gradient-to-r from-[#50D890] to-[#4F98CA] py-3.5 text-base font-bold text-[#272727] transition-all hover:shadow-lg hover:shadow-[#50D890]/25 cursor-pointer hover:scale-[1.02]">
            Proceed to Checkout
          </button>

          <Link
            href="/products"
            className="mt-3 flex items-center justify-center gap-2 py-2 text-sm text-[#EFFFFB]/60 transition-colors hover:text-[#50D890]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

