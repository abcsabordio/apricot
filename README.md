# Apricot

A mobile-first money tracker for the money you actually have. Keep it in **Spaces**, record what comes in and goes out, plan for bills and paydays ahead of time, keep track of who owes whom, and share a Space with the people you manage money with. Apricot works offline, and you can use it without an account.

> **Status:** in development. This is a learning project, built one milestone at a time.

---

## What it does

### Spaces
A **Space** is a named pot of real money, such as *Wallet*, *Bank* or *Savings*. You can have as many as you like, and the home screen shows the total across all your own Spaces.

A Space mirrors physical money, so **it can never go below zero**. If you try to deduct more than a Space holds, the app stops you.

### Recording money
Every change to a Space is a **Transaction** and goes into that Space's history:

| Action | What it does | Colour |
|---|---|---|
| **Add** | Money comes in | 🟢 Green |
| **Deduct** | Money goes out (only if the Space has enough) | 🔴 Red |
| **Set** | Correct the amount to match reality ("my wallet actually has 4,200") | 🟡 Yellow |
| **Transfer** | Move money between two Spaces. One record appears in both histories | 🔵 Blue |
| **Borrow** | You borrowed from someone. Money comes in, and a repayment is expected | 🟢 Green |
| **Lend** | You lent to someone. Money goes out, and their repayment is expected | 🔴 Red |

Every Add and Deduct has a **Category** with an icon, an optional name and a short description:

- **Deduct categories:** Food, Drinks, Groceries, Transportation, Rent, Bills, Phone & Internet, Medicine, Clothes, Shopping, Entertainment, Education, Personal Care, Gifts, Others
- **Add categories:** Salary, Allowance, Business, Side Job, Gift, Donation, Refund, Selling, Interest, Others

History can be filtered by Category, kind and date range, and every filtered list shows its total ("Food this month: 4,350"). Past entries can be edited or deleted, unless the change would push the Space below zero.

### Actual Total and Expected Total
Every Space shows two numbers:

- **Actual Total**: the money that's really there now.
- **Expected Total**: what you'll have once everything you're expecting has happened.

You add **Expected Transactions** for money you know is coming or going: next week's electricity bill, Friday's salary, a planned transfer to savings. They change only the Expected Total, which turns red if it would drop below zero, so you can see a shortfall coming.

When the expected thing happens, you either:
- **Confirm** it. It becomes a real Transaction, and you can change the amount first (the bill was 1,050, not 1,000).
- **Dismiss** it. It disappears without a trace.

Expected Transactions can have a **due date** (with a 9 AM notification) and can **repeat** weekly or monthly. A repeating one appears ahead of time: 7 days before for monthly items, 2 days before for weekly ones.

### Debts
Borrowing and lending create a **Debt** with a **Contact**, someone you name, such as "Juan". Repayments can be partial: the rest stays expected until it's paid. The **Debts** screen shows *I owe* and *Owed to me*, totalled per person.

### Shared Spaces
Invite people by email to share a Space, such as a household fund. The invite shows up in their in-app **Notifications** tab.

- The **Owner** runs the Space. Their Transactions count immediately.
- Everything a **Member** does arrives as an Expected Transaction. Only the Owner can confirm it, and the Owner gets notified when there's something to review.
- Every Transaction shows who made it.

### Works offline, with or without an account
- Use Apricot right away as a **Guest**. Your data stays on your device and everything works offline.
- Create an account (email + password) whenever you like, and your data syncs to the cloud and across your devices. If you already have an account, the app asks whether to merge this device's data into it or discard it.
- Changes made offline sync when you're back online. If two devices together overspend a Space, the later Transaction is turned back into an Expected Deduct, so you can sort out what really happened instead of ending up with a negative balance.

### Reminders
A daily reminder at 12 PM and 9 PM nudges you to bring your Spaces up to date. You can turn it off in settings.

---

## Platforms

- **Android:** app (APK)
- **iPhone and PC:** web app, which can be installed to the home screen
- One currency per account, chosen at first launch. Whole numbers only.

## Tech stack

Everything is on free tiers.

- [Expo](https://expo.dev) (React Native + web), TypeScript, Expo Router
- `expo-sqlite` for storage on the device
- [Supabase](https://supabase.com) for login and the cloud database, with Row Level Security
- Sync written by hand, with no paid sync service
- `expo-notifications` for due dates, reminders and push

## Project structure

```
apricot/
├── README.md
└── app/                   # the Expo project
    └── src/app/           # screens (each file is a screen, via Expo Router)
```

## Running it locally

You need [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.

```bash
cd app
npm install
npx expo start
```

- **Phone:** scan the QR code with Expo Go. Your phone and computer must be on the same Wi‑Fi. If they can't connect, use `npx expo start --tunnel`.
- **Browser:** press `w` in the terminal.
