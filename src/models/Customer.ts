/**
 * Represents a customer in the loyalty points system
 */
export class Customer {
  private _id: string;
  private _points: number;

  constructor(id: string, initialPoints: number = 0) {    
    this._id = id.trim();
    this._points = initialPoints;
  }

  /**
   * Get the customer's unique identifier
   */
  get id(): string {
    return this._id;
  }

  /**
   * Get the customer's current point balance
   */
  get points(): number {
    return this._points;
  }

  /**
   * Add points to the customer's balance
   * @param points - Number of points to add (must be positive)
   */
  addPoints(points: number): void {
    if (points <= 0) {
      throw new Error("Points to add must be positive");
    }
    this._points += points;
  }

  /**
   * Redeem points from the customer's balance
   * @param points - Number of points to redeem (must be positive)
   * @returns true if redemption was successful, false if insufficient balance
   */
  redeemPoints(points: number): boolean {
    if (points <= 0) {
      throw new Error("Points to redeem must be positive");
    }
    
    if (this._points < points) {
      return false; // Insufficient balance
    }
    
    this._points -= points;
    return true;
  }

  /**
   * Check if the customer has a low balance (below 10 points)
   */
  hasLowBalance(): boolean {
    return this._points < 10;
  }

}
