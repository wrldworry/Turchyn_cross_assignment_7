import { createSlice } from '@reduxjs/toolkit';

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 10;

// API events and mocked events can have different id fields.
// This helper normalizes them into one cart item shape before saving in Redux.
const normalizeTicket = (ticket) => ({
  id: String(ticket.id ?? ticket.apiId),
  title: ticket.title,
  city: ticket.city || 'Online event',
  price: ticket.price || '$25',
  imageUrl: ticket.imageUrl,
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const ticket = normalizeTicket(action.payload);
      const existingTicket = state.items.find((item) => item.id === ticket.id);

      // If the ticket already exists, Redux updates quantity instead of duplicating the row.
      if (existingTicket) {
        existingTicket.quantity = Math.min(existingTicket.quantity + 1, MAX_QUANTITY);
        return;
      }

      state.items.push({ ...ticket, quantity: MIN_QUANTITY });
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== String(action.payload));
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const ticket = state.items.find((item) => item.id === String(id));

      if (ticket) {
        ticket.quantity = Math.max(MIN_QUANTITY, Math.min(quantity, MAX_QUANTITY));
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) => state.cart.items.reduce((sum, item) => {
  const numericPrice = Number(String(item.price).replace(/[^0-9.]/g, '')) || 0;
  return sum + numericPrice * item.quantity;
}, 0);

export default cartSlice.reducer;
