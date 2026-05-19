import React, { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import CustomButton from '../components/CustomButton';
import ScreenContainer from '../components/ScreenContainer';
import { clearCart, removeItem, selectCartCount, selectCartItems, selectCartTotal, updateQuantity } from '../store/cartSlice';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { useAppTheme } from '../context/ThemeContext';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const { colors } = useAppTheme();

  const summary = useMemo(() => ({
    count,
    totalLabel: `$${total.toFixed(2)}`,
  }), [count, total]);

  const increaseQuantity = useCallback((item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  }, [dispatch]);

  const decreaseQuantity = useCallback((item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  }, [dispatch]);

  const removeTicket = useCallback((id) => {
    dispatch(removeItem(id));
  }, [dispatch]);

  const clearTickets = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  const renderItem = useCallback(({ item }) => (
    <CartItem
      item={item}
      onIncrease={() => increaseQuantity(item)}
      onDecrease={() => decreaseQuantity(item)}
      onRemove={() => removeTicket(item.id)}
    />
  ), [decreaseQuantity, increaseQuantity, removeTicket]);

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <ScreenContainer contentStyle={styles.screenContent}>
      <FlatList
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Ticket cart</Text>
            <Text style={[styles.description, { color: colors.muted }]}>Redux Toolkit manages added tickets, quantity updates, removal and cart clearing.</Text>
            <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.summaryLabel, { color: colors.muted }]}>Tickets</Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>{summary.count}</Text>
              <Text style={[styles.summaryLabel, { color: colors.muted }]}>Total</Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>{summary.totalLabel}</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Cart is empty</Text>
            <Text style={[styles.emptyText, { color: colors.muted }]}>Open an API event and press “Add to cart” to test Redux state.</Text>
            <CustomButton title="Browse events" icon="home-outline" fullWidth onPress={() => navigation.navigate(SCREENS.HOME)} />
          </View>
        }
        ListFooterComponent={
          items.length ? (
            <View style={styles.footer}>
              <CustomButton title="Clear cart" icon="trash-outline" variant="secondary" fullWidth onPress={clearTickets} />
            </View>
          ) : null
        }
        contentContainerStyle={styles.listContent}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  header: {
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    lineHeight: 21,
  },
  summaryCard: {
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontWeight: '800',
  },
  summaryValue: {
    fontWeight: '900',
    fontSize: 18,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 110,
  },
  emptyCard: {
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    gap: SPACING.md,
    alignItems: 'center',
  },
  emptyTitle: {
    fontWeight: '900',
    fontSize: 18,
  },
  emptyText: {
    textAlign: 'center',
    lineHeight: 21,
  },
  footer: {
    paddingTop: SPACING.sm,
  },
});
