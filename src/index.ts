#!/usr/bin/env node

import { CommandParser } from '@/cli/CommandParser.js';

/**
 * Main entry point for the Customer Loyalty Points System
 */
function main(): void {
  try {
    const program = new CommandParser();
    program.parse(process.argv);
  } catch (error) {
    console.error(`Fatal error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    process.exit(1);
  }
}

// Run the application
main();
