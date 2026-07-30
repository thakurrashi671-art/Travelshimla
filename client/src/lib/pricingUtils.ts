// Pricing rates
export const PRICING_RATES = {
  ADULT_PER_NIGHT: 2500, // ₹2,500 per adult per night
  CHILD_PER_NIGHT: 1500, // ₹1,500 per child per night (50% discount)
  PACKAGE_BASE: 5000, // Base package cost
};

export interface PricingBreakdown {
  adultCost: number;
  childCost: number;
  packageCost: number;
  hotelCost: number;
  totalCost: number;
  perPersonCost: number;
}

/**
 * Calculate total booking cost based on guests, hotel, and duration
 */
export const calculateTotalCost = (
  adults: number,
  children: number,
  hotelPricePerNight: number,
  numberOfNights: number
): PricingBreakdown => {
  // Calculate accommodation costs
  const adultAccommodationCost = adults * hotelPricePerNight * numberOfNights;
  const childAccommodationCost = children * (hotelPricePerNight * 0.5) * numberOfNights; // 50% discount for children
  const hotelCost = adultAccommodationCost + childAccommodationCost;

  // Calculate package costs (per person)
  const adultPackageCost = adults * PRICING_RATES.PACKAGE_BASE;
  const childPackageCost = children * (PRICING_RATES.PACKAGE_BASE * 0.5); // 50% discount for children
  const packageCost = adultPackageCost + childPackageCost;

  // Total cost
  const totalCost = hotelCost + packageCost;
  const totalGuests = adults + children;
  const perPersonCost = totalGuests > 0 ? totalCost / totalGuests : 0;

  return {
    adultCost: adultAccommodationCost + adultPackageCost,
    childCost: childAccommodationCost + childPackageCost,
    packageCost,
    hotelCost,
    totalCost: Math.round(totalCost),
    perPersonCost: Math.round(perPersonCost),
  };
};

/**
 * Format currency for display
 */
export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

/**
 * Get pricing summary text
 */
export const getPricingSummary = (
  adults: number,
  children: number,
  breakdown: PricingBreakdown
): string => {
  const totalGuests = adults + children;
  return `${totalGuests} guest${totalGuests !== 1 ? 's' : ''} - ${formatCurrency(breakdown.totalCost)}`;
};
