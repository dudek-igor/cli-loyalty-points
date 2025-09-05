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

}
