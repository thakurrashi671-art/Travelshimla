import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    itineraryPreference: '',
    budget: '',
    travelDates: '',
    numberOfPeople: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success('Your inquiry has been submitted successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        itineraryPreference: '',
        budget: '',
        travelDates: '',
        numberOfPeople: '',
        message: '',
      });
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to submit inquiry');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        itineraryPreference: formData.itineraryPreference || undefined,
        budget: formData.budget || undefined,
        travelDates: formData.travelDates || undefined,
        numberOfPeople: formData.numberOfPeople ? parseInt(formData.numberOfPeople) : undefined,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Plan Your Custom Itinerary</CardTitle>
        <CardDescription>
          Tell us about your travel preferences and we'll create a personalized itinerary for you
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name *</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Phone *</label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Number of People</label>
              <Input
                type="number"
                name="numberOfPeople"
                value={formData.numberOfPeople}
                onChange={handleChange}
                placeholder="e.g., 4"
                min="1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Preferred Itinerary</label>
              <Select value={formData.itineraryPreference} onValueChange={(value) => handleSelectChange('itineraryPreference', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select itinerary" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3-day-classic">3-Day Classic</SelectItem>
                  <SelectItem value="5-day-adventure">5-Day Adventure</SelectItem>
                  <SelectItem value="7-day-heritage">7-Day Heritage</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Budget Range</label>
              <Select value={formData.budget} onValueChange={(value) => handleSelectChange('budget', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="₹20,000 - ₹50,000">₹20,000 - ₹50,000</SelectItem>
                  <SelectItem value="₹50,000 - ₹100,000">₹50,000 - ₹100,000</SelectItem>
                  <SelectItem value="₹100,000 - ₹200,000">₹100,000 - ₹200,000</SelectItem>
                  <SelectItem value="₹200,000+">₹200,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Travel Dates</label>
            <Input
              type="text"
              name="travelDates"
              value={formData.travelDates}
              onChange={handleChange}
              placeholder="e.g., 15-20 August 2026"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message *</label>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your travel preferences, interests, and any special requirements..."
              rows={5}
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || submitMutation.isPending}
            className="w-full"
          >
            {isSubmitting || submitMutation.isPending ? 'Submitting...' : 'Submit Inquiry'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
