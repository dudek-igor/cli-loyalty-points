import * as readline from "readline";
import { LoyaltyPointsService } from "@/services/LoyaltyPointsService.js";

/**
 * Controller for managing interactive sessions
 */
export class SessionController {
  private loyaltyPointsService: LoyaltyPointsService;
  private rl: readline.Interface | null = null;

  constructor() {
    this.loyaltyPointsService = new LoyaltyPointsService();
  }

  /**
   * Start an interactive session
   * @param initialCommand - Optional initial command to execute
   * @param customerId - Customer ID for initial command
   * @param points - Points for initial command
   */
  startSession(
    initialCommand?: string,
    customerId?: string,
    points?: string
  ): void {
    console.log("Starting Loyalty Points Interactive Session");
    console.log('Type commands or "help" for available commands');
    console.log('Type "exit" or "quit" to end the session\n');

    // Execute initial command if provided
    if (initialCommand && customerId && points) {
      this.executeCommand(`${initialCommand} ${customerId} ${points}`);
    }

    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "loyalty-points> ",
    });

    this.rl.prompt();

    this.rl.on("line", (input: string) => {
      const trimmedInput = input.trim();

      if (trimmedInput === "exit" || trimmedInput === "quit") {
        this.endSession();
        return;
      }

      if (trimmedInput === "help") {
        this.showHelp();
        this.rl?.prompt();
        return;
      }

      if (trimmedInput === "") {
        this.rl?.prompt();
        return;
      }

      this.executeCommand(trimmedInput);
      this.rl?.prompt();
    });

    this.rl.on("close", () => {
      console.log("\nSession closed.");
      process.exit(0);
    });

    // Handle Ctrl+C gracefully
    process.on("SIGINT", () => {
      this.endSession();
    });
  }

  /**
   * End the current session
   */
  private endSession(): void {
    console.log("Session ended.");
    this.rl?.close();
  }

  /**
   * Show help for session commands
   */
  private showHelp(): void {
    console.log("\nAvailable commands:");
    console.log("  earn <customerId> <points>    - Add points to customer");
    console.log(
      "  redeem <customerId> <points>  - Redeem points from customer"
    );
    console.log("  help                          - Show this help");
    console.log("  exit / quit                   - End session");
    console.log("");
  }

  /**
   * Execute a command in the session
   * @param input - User input command
   */
  private executeCommand(input: string): void {
    try {
      let result: string;
      const parts = input.split(" ");
      const command = parts[0]?.toLowerCase();
      const customerId = parts[1];
      const points = this.parsePoints(parts[2]);

      if (!command || !customerId || !points) {
        console.log("Invalid command. Try again.\n");
        return;
      }


      switch (command) {
        case "earn":
          result = this.loyaltyPointsService.earnPoints(
            customerId,
            points
          );
          break;

        case "redeem": {
          result = this.loyaltyPointsService.redeemPoints(
            customerId,
            points
          );
          break;
        }

        default:
          result = `Unknown command: ${command}. Type "help" for available commands.`;
      }
      console.log(result+ "\n");
    } catch (error) {
      console.error(
        `Error: ${error instanceof Error ? error.message : "Unknown error\n"}`
      );
    }
  }
  /**
   * Parse and validate points input
   * @param pointsStr - String representation of points
   * @returns Parsed points number
   */
  private parsePoints(pointsStr: string | undefined): number {
    if (!pointsStr) {
      throw new Error("Points must be a positive whole number");
    }

    const points = parseInt(pointsStr, 10);

    if (isNaN(points) || points <= 0 || !Number.isInteger(points)) {
      throw new Error("Points must be a positive whole number");
    }

    return points;
  }
}
