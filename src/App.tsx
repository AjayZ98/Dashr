import React, { useState, useEffect } from 'react';
import { ViewType, Store, CartItem, Order, UserProfile, Product } from './types';
import { STORES, INITIAL_USER_PROFILE, INITIAL_ORDERS } from './data';

import Onboarding from './components/Onboarding';
import StoreSelect from './components/StoreSelect';
import StoreDetail from './components/StoreDetail';
import CartCheckout from './components/CartCheckout';
import OrdersList from './components/OrdersList';
import OrderDetail from './components/OrderDetail';
import UserProfileView from './components/UserProfileView';

export default function App() {
  // Navigation & Core States
  const [currentView, setCurrentView] = useState<ViewType>(() => {
    const saved = localStorage.getItem('dashr_current_view');
    return (saved as ViewType) || 'onboarding';
  });

  const [selectedStore, setSelectedStore] = useState<Store>(() => {
    const saved = localStorage.getItem('dashr_selected_store_id');
    const store = STORES.find((s) => s.id === saved);
    return store || STORES[0];
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('dashr_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('dashr_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [selectedOrder, setSelectedOrder] = useState<Order>(() => {
    const saved = localStorage.getItem('dashr_selected_order_id');
    const order = INITIAL_ORDERS.find((o) => o.id === saved);
    return order || INITIAL_ORDERS[0];
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('dashr_profile');
    return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
  });

  // Synchronize states with localStorage
  useEffect(() => {
    localStorage.setItem('dashr_current_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('dashr_selected_store_id', selectedStore.id);
  }, [selectedStore]);

  useEffect(() => {
    localStorage.setItem('dashr_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('dashr_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (selectedOrder) {
      localStorage.setItem('dashr_selected_order_id', selectedOrder.id);
    }
  }, [selectedOrder]);

  useEffect(() => {
    localStorage.setItem('dashr_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Handler: Add Item to Cart
  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      // Find if item is already in cart
      const existingIdx = prevItems.findIndex((item) => item.product.id === product.id);

      if (existingIdx > -1) {
        // Increment quantity
        const updated = [...prevItems];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        // Add new item (ensure we record correct currency and store ID!)
        const newItem: CartItem = {
          product,
          quantity: 1,
          storeId: selectedStore.id,
          currency: selectedStore.currency,
        };
        // Clear items from OTHER stores to avoid multi-store cart confusion
        const filtered = prevItems.filter((item) => item.storeId === selectedStore.id);
        return [...filtered, newItem];
      }
    });
  };

  // Handler: Remove Item from Cart
  const handleRemoveFromCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex((item) => item.product.id === product.id);

      if (existingIdx > -1) {
        const updated = [...prevItems];
        if (updated[existingIdx].quantity > 1) {
          updated[existingIdx].quantity -= 1;
          return updated;
        } else {
          // Remove from list
          return updated.filter((item) => item.product.id !== product.id);
        }
      }
      return prevItems;
    });
  };

  // Handler: Place New Order
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setSelectedOrder(newOrder);
    setCartItems([]); // Clear cart
    setCurrentView('order-detail'); // Navigate to active order details
  };

  // Handler: Reorder previous receipt
  const handleReorder = (order: Order) => {
    // Find the store of this order
    const store = STORES.find((s) => s.id === order.storeId);
    if (store) {
      setSelectedStore(store);
      // Reassemble the cart items
      const newCartItems: CartItem[] = order.items.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        storeId: order.storeId,
        currency: order.currency,
      }));
      setCartItems(newCartItems);
      setCurrentView('cart');
    } else {
      alert('The supermarket is currently unavailable.');
    }
  };

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
    setCurrentView('store-detail');
  };

  const handleSelectOrder = (order: Order) => {
    setSelectedOrder(order);
    setCurrentView('order-detail');
  };

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
  };

  const handleOnboardingComplete = (phone: string) => {
    setUserProfile((prev) => ({ ...prev, phone }));
    setCurrentView('stores');
  };

  // Render correct screen depending on current view
  const renderView = () => {
    switch (currentView) {
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'stores':
        return (
          <StoreSelect
            onSelectStore={handleSelectStore}
            onNavigate={handleNavigate}
            cartCount={cartItems.length}
          />
        );
      case 'store-detail':
        return (
          <StoreDetail
            store={selectedStore}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onNavigate={handleNavigate}
          />
        );
      case 'cart':
        return (
          <CartCheckout
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={handleNavigate}
          />
        );
      case 'orders':
        return (
          <OrdersList
            orders={orders}
            onSelectOrder={handleSelectOrder}
            onReorder={handleReorder}
            onNavigate={handleNavigate}
            cartCount={cartItems.length}
          />
        );
      case 'order-detail':
        return (
          <OrderDetail
            order={selectedOrder}
            onNavigate={handleNavigate}
            onReorder={handleReorder}
            cartCount={cartItems.length}
          />
        );
      case 'profile':
        return (
          <UserProfileView
            profile={userProfile}
            onUpdateProfile={setUserProfile}
            onNavigate={handleNavigate}
            cartCount={cartItems.length}
          />
        );
      default:
        return <Onboarding onComplete={handleOnboardingComplete} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background shadow-2xl relative border-x border-outline-variant/10">
      {renderView()}
    </div>
  );
}
