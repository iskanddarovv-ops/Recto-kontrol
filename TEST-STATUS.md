# RESTO CONTROL — verification record

## Automated checks run in the project workspace

- [x] Decimal kg multiplication: 2.76 × 80,000 = 220,800
- [x] Leftover deduction followed by extra percentage
- [x] Split payment balance; unpaid and overpaid bills cannot close
- [x] Sale record retains order and payment details

Latest run: `node --test src/domain.test.js` — 4 passed, 0 failed.

## Build/device checks still required

- [ ] `npm install` and `npm run build` in GitHub Actions
- [ ] APK installation and launch on the target Android phone
- [ ] First-launch activation and persistence after restart
- [ ] Create/edit/delete/reorder tables and rooms
- [ ] Reservation creation, cancellation and conversion to an order
- [ ] Product/category CRUD, variant pricing, kg decimal entry and search
- [ ] Default table preset and reusable independent saved presets
- [ ] Add/reduce/delete order lines and verify action history old/new quantities
- [ ] Select multiple leftover items and quantities; verify sales quantity exclusion
- [ ] Final receipt and arbitrary extra percentage
- [ ] Cash, card and split payment; reject underpayment/overpayment
- [ ] Camera receipt capture and image persistence
- [ ] Daily, weekly, monthly and custom-range reports
- [ ] Sales history detail and payment/receipt detail
- [ ] VIP activation, monthly expiry, owner override and data preservation
- [ ] Full backup/restore including receipt photos
- [ ] Offline operation, force-close, app restart and phone reboot
- [ ] Upgrade install with the same persistent signing key without data loss

Do not interpret unchecked items as passed. Test on a backed-up device before live restaurant use.
