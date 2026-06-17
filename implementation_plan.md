# Implementation Plan

[Overview]
Ensure checkout-related notifications are added to the notification bell list without blocking the UI, and make clicking the bell reliably shows the newest notification details.

This implementation fits your POS layout by using the existing `Header` bell dropdown as the notification center and feeding it from checkout actions. Right now checkout triggers a toast and (optionally) `pos:notify`. The bell dropdown is already listening to `pos:notify` and updating its internal `items` state. The remaining problem you reported (“bell still blocking”) is caused by how notification opening is handled and how/when the dropdown is shown.

To make it cleaner:
- When a new notification arrives, we push the details into the bell list.
- We do **not** force-open the dropdown in a way that interferes with the order panel.
- We support “clear” and “close on outside click” behavior.

[Types]
Add a typed notification payload (`pos:notify` detail) and ensure checkout dispatches that payload.

Define:
- `type PosNotifyPayload = { message: string }`
- Notification items are already typed in `Header.tsx` as:
  - `NotificationItem = { id: string; message: string; createdAt: number }`

Validation rules:
- Notification message must be a non-empty string.
- If no message is provided, the event is ignored.

[Files]
Modify existing header bell behavior and update checkout code to dispatch persistent notifications.

Changes:
- `src/components/pos/Header.tsx`
  - Update the `pos:notify` handler so it **adds** notification items but does not force `setOpen(true)` automatically.
  - Keep the unread count and allow manual opening on bell click.
  - Ensure outside-click closes only when the dropdown is open.
- `src/App.tsx`
  - In `onCheckout`, replace/augment toast-only flow with dispatching `CustomEvent('pos:notify', { detail: { message: notifText } })`.
  - Optionally keep the toast as well, but the bell must always receive the structured details.

No new files required.

[Functions]
Modify functions that handle notification events and checkout actions.

- `src/components/pos/Header.tsx`
  - `useEffect(() => { const onNotif = ... })`:
    - Currently it calls `setOpen(true)` on new notifications.
    - Change to: always `setItems(...)`, and **do not** auto-open.
  - `onDoc` outside click remains to close dropdown if open.
- `src/App.tsx`
  - `onCheckout` callback passed to `RightOrderPanel`:
    - Compute `notifText` as checkout details.
    - Dispatch `document.dispatchEvent(new CustomEvent('pos:notify', { detail: { message: notifText } }))`.
    - Ensure the message is concise and includes order type, item count, total, and summary.

[Classes]
No class changes.

[Dependencies]
No new dependencies.

[Testing]
Manual testing only:
- Add items and click checkout.
- Confirm:
  1) Notification bell list updates (unread badge increments).
  2) Dropdown does NOT block/overlay the order panel unless user clicks bell.
  3) Clicking bell shows latest notification with readable message and timestamp.
  4) Clicking outside closes the dropdown.
  5) Clear button empties list and resets dropdown.

[Implementation Order]
1. Inspect `Header.tsx` notification event handling and current open/close behavior.
2. Update `Header.tsx` to stop auto-opening on new notifications.
3. Update `App.tsx` checkout to dispatch `pos:notify` with checkout details.
4. Run dev server and verify bell behavior (list updates, non-blocking, clear works). 

