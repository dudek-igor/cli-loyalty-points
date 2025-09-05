import { Customer } from '@/models/Customer.js';

/**
 * Manages customer loyalty points operations
 */
export class LoyaltyPointsService{
  private customers: Map<string, Customer> = new Map();

  /**
   * Get or create a customer by ID
   * @param customerId - The customer's unique identifier
   * @returns The customer instance
   */
  private getOrCreateCustomer(customerId: string): Customer {
    if (!this.customers.has(customerId)) {
      this.customers.set(customerId, new Customer(customerId));
    }
    return this.customers.get(customerId)!;
  }

  /**
   * Add points to a customer's balance
   * @param customerId - The customer's unique identifier
   * @param points - Number of points to add
   * @returns Success message
   */
  earnPoints(customerId: string, points: number): string {
    try {
      const customer = this.getOrCreateCustomer(customerId);
      customer.addPoints(points);
      return `Added ${points} points to customer ${customerId}. New balance: ${customer.points} points.`;
    } catch (error) {
      throw new Error(`Failed to earn points: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Redeem points from a customer's balance
   * @param customerId - The customer's unique identifier
   * @param points - Number of points to redeem
   * @returns Success message or error message
   */
  redeemPoints(customerId: string, points: number): string {
    try {
      const customer = this.getOrCreateCustomer(customerId);
      
      // Check if customer has sufficient balance
      if (customer.points < points) {
        return `Error: Customer ${customerId} has insufficient balance. Current balance: ${customer.points} points, requested: ${points} points.`;
      }

      // Attempt redemption
      const success = customer.redeemPoints(points);
      
      if (!success) {
        return `Error: Failed to redeem points for customer ${customerId}.`;
      }

      // Check for low balance warning
      let result = `Redeemed ${points} points from customer ${customerId}. New balance: ${customer.points} points.`;
      
      if (customer.hasLowBalance()) {
        result += `\nWarning: Customer ${customerId} has a low balance: ${customer.points} points.`;
      }

      return result;
    } catch (error) {
      throw new Error(`Failed to redeem points: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

}
