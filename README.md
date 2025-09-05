# Customer Loyalty Points System

A TypeScript CLI application for managing customer loyalty points with earn and redeem operations.

## Prerequisites

- Node.js 22.0.0+
- npm

## Installation

```bash
# Install dependencies and build
npm install && npm run build

# Link globally
npm link
```

## Usage

```bash
# Earn points (starts interactive session after execution)
loyalty-points earn "customer123" 100

# Redeem points (starts interactive session after execution)
loyalty-points redeem "customer123" 50
```

### Interactive Session

After executing any command, the application enters interactive mode where you can continue using commands without losing data:

```bash
loyalty-points> earn user123 100
Added 100 points to customer user123. New balance: 100 points.

loyalty-points> redeem user123 50
Redeemed 50 points from customer user123. New balance: 50 points.

loyalty-points> redeem user123 60
Error: Customer user123 has insufficient balance. Current balance: 50 points, requested: 60 points.

loyalty-points> redeem user123 45
Redeemed 45 points from customer user123. New balance: 5 points.
Warning: Customer user123 has a low balance: 5 points.

loyalty-points> help
Available commands:
  earn <customerId> <points>    - Add points to customer
  redeem <customerId> <points>  - Redeem points from customer
  help                          - Show this help
  exit / quit                   - End session

loyalty-points> exit
Session ended.
```

### Error Handling

The application provides clear error messages for invalid inputs:

```bash
loyalty-points> earn user123 abc
Error: Points must be a positive whole number

loyalty-points> earn user123 -10
Error: Points must be a positive whole number

loyalty-points> earn
Invalid command. Try again.

loyalty-points> invalid command
Unknown command: invalid. Type "help" for available commands.
```

## Architecture

### Project Structure

```
src/
├── models/
│   └── Customer.ts           # Customer data model
├── services/
│   └── LoyaltyPointsService.ts # Business logic for loyalty points
├── controllers/
│   └── SessionController.ts  # Interactive session management
├── cli/
│   └── CommandParser.ts      # CLI argument parsing
└── index.ts                  # Application entry point
```

### Architecture Overview

The application follows a layered architecture pattern:

```
┌─────────────────┐
│   Command Line  │
│   Interface     │
└─────────┬───────┘
          │
┌─────────▼───────┐
│  CommandParser  │
│  (CLI Layer)    │
└─────────┬───────┘
          │
┌─────────▼───────┐
│ SessionController│
│ (Controller)    │
└─────────┬───────┘
          │
┌─────────▼───────┐
│LoyaltyPointsService│
│ (Service Layer) │
└─────────┬───────┘
          │
┌─────────▼───────┐
│   Customer      │
│ (Model Layer)   │
└─────────────────┘
```

### Data Flow

1. **CLI Input**: User enters command via command line
2. **Parsing**: CommandParser processes arguments and starts session
3. **Session**: SessionController manages interactive session
4. **Validation**: Input validation occurs in SessionController
5. **Business Logic**: LoyaltyPointsService executes the operation
6. **Data Model**: Customer model handles point calculations
7. **Response**: Result is returned through the layers to the user

## Development

```bash
# Build project
npm run build

# Run in dev mode (single execution)
npm run dev <command>

# Run in dev mode with auto-restart (nodemon)
npm run dev:watch <command>

# Run in prod mode
npm run start <command>
```
---

**Note**: This application stores data in-memory and will lose all customer data when the application exits.