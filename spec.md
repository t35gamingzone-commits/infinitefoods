# InfiniteFoods — Complete Delivery System

## Current State
App has: phone OTP login, GPS location, 48+ restaurants across India, cart/checkout, payment modal, order tracking animation (Placed → Preparing → On the Way → Delivered), /rider page with basic order accept/reject, /admin page with tabs for menu/restaurants/orders/delivery partners.

Missing: unified real-time order context shared across all 3 views, rider login separation, live map for rider showing both restaurant + customer pins, customer seeing rider's live moving location on map after order, admin seeing all live orders with location, order assignment flow (first rider to accept gets the order).

## Requested Changes (Diff)

### Add
- `OrderContext` — global shared state for orders, riders, restaurants
  - Orders with status: pending → accepted → picked_up → delivered
  - Each order has: id, customer phone, rider phone, restaurant coords, customer coords, items, total, status
  - Simulated rider GPS movement (moves toward customer over time intervals)
- Rider login page inside `/rider` — separate phone + OTP (OTP: 5678 for riders)
- Rider dashboard showing:
  - Incoming order notification card (pulsing) when new order arrives
  - Map with two pins: orange = restaurant, green = customer
  - Accept / Reject buttons
  - After accept: "Picked Up" then "Delivered" buttons
  - Rider's simulated location updates visible to customer
- Customer order tracking page:
  - After placing order, show live map with moving rider dot
  - Rider's location updates every 2 seconds (animated movement)
  - Show ETA countdown
  - Status steps: Order Placed → Restaurant Confirmed → Rider Assigned → Out for Delivery → Delivered
- Admin panel enhancements:
  - Live Orders tab showing all active orders with status badges
  - Live Map tab showing all riders' current locations as pins on map canvas
  - Add Delivery Partner form (name, phone, area)
  - Add Restaurant form (name, city, cuisine, address, phone)
  - Order status override (admin can change any order status)

### Modify
- RiderPage: add login gate, connect to OrderContext
- OrderTrackingPage: connect to OrderContext, show live rider location
- AdminPage: connect to OrderContext, add live map tab
- App.tsx: wrap with OrderProvider
- CartContext/PaymentModal: on order place, create order in OrderContext

### Remove
- Nothing removed

## Implementation Plan
1. Create `src/frontend/src/contexts/OrderContext.tsx` with full order management, rider simulation, GPS movement
2. Create `src/frontend/src/components/LiveDeliveryMap.tsx` — SVG/canvas map showing animated pins
3. Update `RiderPage.tsx` — rider login + full dashboard with map + accept/deliver flow
4. Update `OrderTrackingPage.tsx` — connect to OrderContext, show live rider movement
5. Update `AdminPage.tsx` — live orders tab, live map tab, add restaurant/rider forms
6. Update `App.tsx` — add OrderProvider
7. Update `PaymentModal.tsx` — on payment success, dispatch order to OrderContext
