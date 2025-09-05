# Customer Loyalty Points System

A TypeScript CLI application for managing customer loyalty points with earn, redeem, and balance operations.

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
# Earn points
loyalty-points earn "customer123" 100

# Redeem points
loyalty-points redeem "customer123" 50

# Check balance
loyalty-points balance "customer123"
```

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

### Development with Nodemon

For active development, use `npm run dev:watch` which automatically restarts the application when you make changes to TypeScript files in the `src/` directory.

**Features:**
- ✅ **Auto-restart**: Restarts on file changes
- ✅ **TypeScript support**: Watches `.ts` files
- ✅ **Smart ignoring**: Ignores test files
- ✅ **1-second delay**: Prevents rapid restarts

---

**Note**: This application stores data in-memory and will lose all customer data when the application exits.
