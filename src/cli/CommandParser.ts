import { Command } from 'commander';
import { SessionController } from '@/controllers/SessionController.js';

/**
 * Command-line interface parser for the loyalty points system
 */
export class CommandParser {
  private sessionController: SessionController;
  private program: Command;

  constructor() {
    this.sessionController = new SessionController();
    this.program = new Command();
    this.setupCommands();
  }

  /**
   * Set up all available commands
   */
  private setupCommands(): void {
    this.program
      .name('loyalty-points')
      .description('Customer Loyalty Points Management System')
      .version('1.0.0');

    // Earn points command
    this.program
      .command('earn')
      .description('Add points to a customer\'s balance')
      .argument('<customerId>', 'Customer ID')
      .argument('<points>', 'Number of points to add')
      .action((customerId: string, points: string) => {
        this.sessionController.startSession("earn", customerId, points);
      });

    // Redeem points command
    this.program
      .command('redeem')
      .description('Redeem points from a customer\'s balance')
      .argument('<customerId>', 'Customer ID')
      .argument('<points>', 'Number of points to redeem')
      .action((customerId: string, points: string) => {
        this.sessionController.startSession("redeem", customerId, points); 
      });

  }


  /**
   * Parse command line arguments and execute the appropriate command
   */
  parse(args: string[]): void {
    this.program.parse(args);
  }
}
