import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Minus, Users } from 'lucide-react';

interface GuestSelectorProps {
  adults: number;
  children: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
  onNext: () => void;
}

export const GuestSelector: React.FC<GuestSelectorProps> = ({
  adults,
  children,
  onAdultsChange,
  onChildrenChange,
  onNext,
}) => {
  const totalGuests = adults + children;
  const minGuests = 1;
  const maxGuests = 10;

  const handleAdultsIncrease = () => {
    if (totalGuests < maxGuests) {
      onAdultsChange(adults + 1);
    }
  };

  const handleAdultsDecrease = () => {
    if (adults > 1) {
      onAdultsChange(adults - 1);
    }
  };

  const handleChildrenIncrease = () => {
    if (totalGuests < maxGuests) {
      onChildrenChange(children + 1);
    }
  };

  const handleChildrenDecrease = () => {
    if (children > 0) {
      onChildrenChange(children - 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Users className="w-12 h-12 text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Select Guests</h2>
        <p className="text-muted-foreground">How many people will be traveling?</p>
      </div>

      <div className="space-y-4">
        {/* Adults Selection */}
        <Card className="p-6 border-2 border-border hover:border-teal-600 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Adults</h3>
              <p className="text-sm text-muted-foreground">Age 13 or above</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={handleAdultsDecrease}
                disabled={adults <= 1}
                className="h-8 w-8 p-0"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-2xl font-bold text-teal-600 w-8 text-center">
                {adults}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleAdultsIncrease}
                disabled={totalGuests >= maxGuests}
                className="h-8 w-8 p-0"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Children Selection */}
        <Card className="p-6 border-2 border-border hover:border-teal-600 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Children</h3>
              <p className="text-sm text-muted-foreground">Age 2 to 12</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={handleChildrenDecrease}
                disabled={children <= 0}
                className="h-8 w-8 p-0"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-2xl font-bold text-teal-600 w-8 text-center">
                {children}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleChildrenIncrease}
                disabled={totalGuests >= maxGuests}
                className="h-8 w-8 p-0"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Summary */}
      <Card className="p-4 bg-teal-50 border-teal-200">
        <p className="text-center text-teal-900 font-semibold">
          Total Guests: {totalGuests}
        </p>
      </Card>

      {/* Next Button */}
      <Button
        onClick={onNext}
        disabled={totalGuests < minGuests}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg"
      >
        Continue to Date Selection
      </Button>
    </div>
  );
};
