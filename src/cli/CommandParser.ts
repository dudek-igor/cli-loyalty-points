import { Command } from 'commander';
import { LoyaltyPointsService } from '@/services/LoyaltyPointsService.js';

/**
 * Command-line interface parser for the loyalty points system
 */
export class CommandParser {
  private loyaltyManager: LoyaltyPointsService;
  private program: Command;

  constructor() {
    this.loyaltyManager = new LoyaltyPointsService();
    this.program = new Command();
  }
  /**
   * Parse command line arguments and execute the appropriate command
   */
  parse(args: string[]): void {
    this.program.parse(args);
  }
}
