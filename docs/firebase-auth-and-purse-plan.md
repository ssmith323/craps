# Firebase Authentication and Purse Plan

## Goals

- Use Firebase Authentication for sign-in.
- Initially support Google, Twitter/X, and GitHub.
- Add email/password account creation and sign-in in a later phase.
- Display the signed-in player's name.
- Persist a shared virtual currency purse across games and sessions.

## Current App Integration

- `src/app/craps/context/UserProvider.tsx` owns the current in-memory `money` state.
- `src/app/page.tsx` asks for starting money and initializes that state.
- `src/app/common/ProtectedRoute.tsx` currently treats `money < 0` as unauthenticated/unninitialized.
- `src/app/common/Header/index.tsx` has no identity or purse UI.
- The Firebase packages are not yet dependencies in `package.json`.
- Firebase Hosting configuration exists, but Firebase Auth and Firestore setup has not been integrated into the app.

## Working Assumptions

- Social sign-in creates an account/profile automatically.
- A player-facing username is required because provider display names are not guaranteed to be unique or appropriate.
- The purse contains virtual, non-purchaseable/non-withdrawable currency unless requirements say otherwise.
- One canonical purse is shared across blackjack, craps, roulette, slots, and future games.
- New accounts start with a 1,000-unit purse.
- Players have a separate purse-reset action; the initial plan is to allow reset once per day and restore the purse to 1,000 units.

## Starting Purse Policy

The initial policy is:

- Grant 1,000 units when a player's account and purse are created.
- Allow a player-visible "Reset purse" action.
- Permit one reset per 24-hour period.
- Reset the purse to 1,000 units, rather than adding 1,000 to the current balance.
- Record resets in the purse audit/transaction history.

This policy should be presented clearly in the UI and should not be described as real-money, purchasable, or withdrawable currency.

Before implementation, confirm:

- Whether the 24-hour window is calendar-day based or rolling 24 hours.
- Whether resetting is allowed while a wager/session is active.
- Whether a reset should be hidden or disabled at a nonzero balance and offered only when depleted.
- What transaction name and copy should be used for reset operations.
- Whether the initial 1,000-unit grant is retried safely if account/profile/purse setup is interrupted.

## 1. Firebase Project Setup

1. Create/select the Firebase project and enable Google, GitHub, and Twitter/X providers.
2. Register development and production domains and configure OAuth redirect/callback settings.
3. Enable Firestore and Firebase Emulator Suite for local development.
4. Add public Firebase configuration environment variables.
5. Add the Firebase SDK dependency.
6. Add modular Firebase initialization under `src/app/firebase/`.
7. Update Firebase Hosting configuration if needed for the deployed Next.js setup.

Service-account credentials must never be exposed to the client.

## 2. Identity and Data Model

Add an `AuthProvider` beside `UserProvider` with loading, signed-out, signed-in, and profile-loading states.

Recommended Firestore documents:

```text
users/{uid}
  displayName
  username
  usernameNormalized
  photoURL
  providers[]
  createdAt
  updatedAt

purses/{uid}
  balance
  currency
  version
  updatedAt
  updatedBy
```

Optional audit data:

```text
purseTransactions/{transactionId}
  uid
  game
  type: wager | payout | refund | adminAdjustment
  amount
  balanceAfter
  idempotencyKey
  createdAt
```

Keep profile and purse documents separate so profile UI and frequent balance updates can be managed independently.

### Architecture Overview

```mermaid
flowchart LR
    Player[Player] --> App[Next.js Casino App]
    App --> Auth[Firebase Authentication]
    App --> Firestore[(Firestore)]
    App --> Functions[Cloud Functions]
    Functions --> Firestore
    Functions --> Auth

    subgraph Client
        App
    end

    subgraph Firebase
        Auth
        Firestore
        Functions
    end
```

## 3. Social Sign-in and Account Creation

Create a sign-in page or modal with Google, GitHub, and Twitter/X options.

On first successful sign-in:

1. Read/create `users/{uid}`.
2. Seed display name/photo from Firebase/provider profile data.
3. Prompt for a username if none exists.
4. Validate and normalize the username.
5. Reserve/check username uniqueness.
6. Create the purse with an agreed fixed welcome balance.
7. Redirect to the lobby.

A callable Cloud Function should perform username reservation in a transaction because Firestore rules alone should not be relied on for global username uniqueness.

Provider linking:

- Let Firebase handle provider account collisions.
- Support explicitly linking additional providers from account settings.
- Avoid silently merging accounts based only on a shared email unless that behavior is explicitly accepted.

### Social Sign-in and First-run Flow

```mermaid
flowchart TD
    Start([Open app]) --> AuthCheck{Firebase session?}
    AuthCheck -->|No| SignIn[Choose sign-in provider]
    SignIn --> Provider[Google, GitHub, or Twitter/X]
    Provider --> FirebaseAuth[Firebase Authentication]
    FirebaseAuth --> Session{Sign-in successful?}
    Session -->|No| SignInError[Show sign-in error] --> SignIn
    Session -->|Yes| ProfileCheck{User profile exists?}
    AuthCheck -->|Yes| ProfileCheck

    ProfileCheck -->|No| CreateProfile[Create user profile]
    CreateProfile --> Username[Choose and validate username]
    Username --> Reserved{Username available?}
    Reserved -->|No| Username
    Reserved -->|Yes| Provision[Reserve username and create purse]
    Provision --> Lobby[Open lobby]

    ProfileCheck -->|Yes| UsernameCheck{Username configured?}
    UsernameCheck -->|No| Username
    UsernameCheck -->|Yes| Lobby
```

## 4. Replace Session Entry and Route Protection

Replace the `money < 0` sentinel and starting-money form.

Suggested states:

- `authLoading`
- `signedOut`
- `profileLoading`
- `ready`

- Signed-out users see sign-in rather than game pages.
- Signed-in/profile-ready users can enter protected game routes.
- [src/app/page.tsx](/Users/ssmith/dev/craps/src/app/page.tsx) becomes a lobby/sign-in experience.
- The starting-money page/form should be removed or converted to first-account setup.
- [ProtectedRoute.tsx](/Users/ssmith/dev/craps/src/app/common/ProtectedRoute.tsx) should check Firebase auth/profile instead of purse sentinel state.

### Application and Route States

```mermaid
stateDiagram-v2
    [*] --> AuthLoading
    AuthLoading --> SignedOut: No Firebase session
    AuthLoading --> ProfileLoading: Firebase session found
    SignedOut --> AuthLoading: Sign-in starts
    ProfileLoading --> FirstRunSetup: Profile or username missing
    ProfileLoading --> Ready: Profile and purse available
    FirstRunSetup --> Ready: Setup complete
    Ready --> SignedOut: Sign-out

    SignedOut --> [*]: No route access
    Ready --> ProtectedRoute: Open protected game
    ProtectedRoute --> Ready
```

## 5. Integrate Identity and Purse State

Refactor [UserContext.ts](/Users/ssmith/dev/craps/src/app/craps/context/UserContext.ts) and [UserProvider.tsx](/Users/ssmith/dev/craps/src/app/craps/context/UserProvider.tsx) to include:

- Firebase user
- profile
- loading/error
- purse balance
- sign-out
- profile refresh/update

The UI should subscribe to purse/profile data and display:

- username/display name
- optional profile avatar
- shared purse balance
- loading/error/offline states

The header should obtain or receive current profile/purse state and show identity and balance.

### Data Ownership and UI Updates

```mermaid
sequenceDiagram
    participant App as Casino App
    participant Auth as Firebase Auth
    participant Profile as users/{uid}
    participant Purse as purses/{uid}
    participant Header as Header

    App->>Auth: Observe auth state
    Auth-->>App: Current Firebase user
    App->>Profile: Subscribe to profile
    Profile-->>App: Display name and username
    App->>Purse: Subscribe to purse
    Purse-->>App: Balance and version
    App->>Header: Provide identity and balance
    Header-->>App: Render player name and purse
```

## 6. Purse Persistence

Use one atomic transaction per meaningful balance-changing operation rather than debounced/whole-document writes.

A purse transaction should:

1. Read the latest purse.
2. Verify sufficient funds.
3. Update balance.
4. Increment version.
5. Write an idempotency-keyed transaction.
6. Tolerate retries.

The current payouts and wagers are largely client-side. For a trustworthy purse:

- **Persistence MVP:** rules allow users to read their purse/profile but prohibit direct purse writes; Cloud Functions handle settlement.
- **Integrity phase:** use signed/idempotent settlement requests and server-validated game amounts.
- **Authoritative phase:** move supported game sessions/results to server logic where tamper resistance is required.

Do not grant broad `allow write: if request.auth.uid == uid` purse rules; that would let clients set their own balance.

### Purse Settlement Flow

```mermaid
sequenceDiagram
    participant Game as Game Client
    participant Function as Cloud Function
    participant Purse as purses/{uid}
    participant Audit as purseTransactions

    Game->>Function: Settlement request + idempotency key
    Function->>Purse: Transactionally read balance
    Purse-->>Function: Current balance and version
    alt Invalid or insufficient funds
        Function-->>Game: Reject settlement
    else Valid settlement
        Function->>Purse: Apply balance change atomically
        Function->>Audit: Write idempotency-keyed transaction
        Purse-->>Game: Updated balance subscription
    end
```

### Daily Purse Reset Flow

```mermaid
flowchart TD
    Request([Player requests Reset purse]) --> Auth{Signed in and profile ready?}
    Auth -->|No| Reject[Reject request]
    Auth -->|Yes| Active{Active wager/session?}
    Active -->|Yes| ActiveError[Block or defer reset] --> Request
    Active -->|No| Cooldown{Reset within prior 24 hours?}
    Cooldown -->|Yes| CooldownError[Show next reset time] --> Request
    Cooldown -->|No| Function[Cloud Function reset request]
    Function --> Transaction[Atomic purse transaction]
    Transaction --> SetBalance[Set balance to 1,000]
    SetBalance --> Record[Record reset and reset timestamp]
    Record --> Success[Show updated purse]
```

## 7. Password/Account Creation Later

Second auth phase:

- Enable Email/Password.
- Add email/password sign-up and sign-in.
- Add email verification and password reset.
- Reuse profile/username/purse provisioning.
- Support linking a password identity to an existing social account.
- Extend sign-in UI with provider options and email form.

## 8. Testing and Rollout

Add:

- Firebase Emulator tests for profile creation, username uniqueness, providers, and purse rules.
- Unit tests for profile and purse state.
- Playwright flows for signed-out, sign-in, first-run account setup, sign-out, reload persistence, and insufficient funds.
- Rules tests proving users cannot read or modify another player's purse and cannot directly alter their purse.
- Multi-tab/retry tests for concurrent purse transactions.
- Smoke tests for provider redirects and OAuth configuration.

## Implementation Sequence

1. Firebase SDK/config/emulators.
2. Auth provider and social sign-in.
3. Profile/username account creation.
4. Replace route/money sentinel gating.
5. Header identity/purse display.
6. Firestore profile/purse subscriptions.
7. Cloud Function/transaction-based purse settlement.
8. Security rules and emulator tests.
9. Password auth and account linking.
10. Persistence and OAuth Playwright coverage.

## GitHub Tracking

- [Firebase project setup and Auth/Firestore configuration](https://github.com/ssmith323/craps/issues/12)
- [Google, GitHub, and Twitter/X sign-in](https://github.com/ssmith323/craps/issues/5)
- [First-run profile and username creation](https://github.com/ssmith323/craps/issues/6)
- [Replace starting-money and route sentinel with Firebase auth](https://github.com/ssmith323/craps/issues/7)
- [Show signed-in player name and purse in header](https://github.com/ssmith323/craps/issues/8)
- [Persistent profile/purse data model, rules, and settlement](https://github.com/ssmith323/craps/issues/9)
- [Once-per-day player reset to 1,000 units](https://github.com/ssmith323/craps/issues/11)
- [Email/password auth and account linking later](https://github.com/ssmith323/craps/issues/10)

## Open Decisions

- Fixed welcome purse amount: currently proposed at 1,000 units.
- Replenishment/reset cadence: player reset once per 24-hour period, restore to 1,000 units.
- Allowed username length and character rules.
- Whether display name and username are editable.
- Whether Twitter/X OAuth configuration is available in the project.
- Starting security posture: persistence MVP versus backend-only purse mutation.
- Whether virtual currency is presented as "money", "purse", "coins", or another term.

## Update Log

- 2026-12-26: Added initial GitHub issues and tracking links.
- 2026-12-26: Proposed 1,000-unit account starting purse and once-per-day player reset to 1,000 units.
- 2026-12-26: Added Mermaid diagrams for architecture, account creation, route states, purse data, settlement, and reset.
- 2026-12-26: Initial Firebase auth and purse plan captured.
