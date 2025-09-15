# Implementation of the Call-Based usage tracking and credit system

## Phase 1: Database & Backend Setup

1. **Update User Schema** (1-2 days)
   - Add `credits` column (INTEGER, default 25)
   - Add `lastResetDate` (TIMESTAMP)
   - Create migration script

2. **Create Usage Tracking** (2-3 days)
   - Add `usage` table with:
     - `id` (UUID)
     - `userId` (UUID, foreign key)
     - `type` (ENUM: 'chat', 'tool')
     - `count` (INTEGER)
     - `createdAt` (TIMESTAMP)

3. **Implement Middleware** (2 days)
   - Create `checkCredits` function
   - Create `decrementCredits` function
   - Add to chat route

## Phase 2: Stripe Integration (3-4 days)

1. **Setup Stripe** (1 day)
   - Create Stripe account
   - Add `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` to env

2. **Create API Endpoints** (2 days)
   - `/api/credits/purchase` (initiate checkout)
   - `/api/credits/balance` (get current balance)
   - `/api/credits/history` (get usage history)

3. **Webhook Handler** (1 day)
   - Process successful payments
   - Update user credits

## Phase 3: Frontend Updates (2-3 days)

1. **Credit Display Component** (1 day)
   - Show current balance
   - Add "Buy Credits" button

2. **Purchase Flow** (1-2 days)
   - Credit packages selection
   - Checkout with Stripe
   - Success/failure states

## Phase 4: Testing & Deployment (2 days)

1. **Testing** (1 day)
   - Unit tests for credit logic
   - Integration tests for Stripe
   - End-to-end test for purchase flow

2. **Deployment** (1 day)
   - Database migration
   - Environment setup
   - Monitoring

## Implementation Notes:

1. **Rate Limiting**:
   - Track calls per user
   - Implement daily limits

2. **Error Handling**:
   - Handle insufficient credits
   - Handle failed payments
   - Handle concurrent updates

3. **Security**:
   - Validate all inputs
   - Use transactions for credit updates
   - Protect API endpoints

## Next Steps:

1. Start with database schema updates
2. Implement basic credit tracking
3. Add Stripe integration
4. Build UI components

