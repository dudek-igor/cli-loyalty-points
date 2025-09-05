import { Customer } from '@/models/Customer.js';

/**
 * Manages customer loyalty points operations
 */
export class LoyaltyPointsService{
  private customers: Map<string, Customer> = new Map();

}
