import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Plus, Trash2, Bell } from "lucide-react";

interface Booking {
  id: number;
  type: "itinerary" | "hotel" | "tour";
  title: string;
  date: Date;
}

interface ReminderFormProps {
  booking: Booking;
  onSuccess: () => void;
}

function ReminderForm({ booking, onSuccess }: ReminderFormProps) {
  const [reminderType, setReminderType] = useState<"one_week" | "three_days" | "one_day" | "same_day">("one_day");
  const [loading, setLoading] = useState(false);

  const createMutation = trpc.reminders.createReminder.useMutation({
    onSuccess: () => {
      setLoading(false);
      toast.success("Reminder created successfully");
      onSuccess();
    },
    onError: (error) => {
      setLoading(false);
      toast.error(error.message || "Failed to create reminder");
    },
  });

  const handleCreate = async () => {
    setLoading(true);
    await createMutation.mutateAsync({
      bookingId: booking.id,
      bookingType: booking.type,
      bookingDate: booking.date,
      bookingTitle: booking.title,
      reminderType,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="reminder-type">Reminder Time</Label>
        <Select value={reminderType} onValueChange={(value: any) => setReminderType(value)}>
          <SelectTrigger id="reminder-type" className="mt-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="one_week">1 Week Before</SelectItem>
            <SelectItem value="three_days">3 Days Before</SelectItem>
            <SelectItem value="one_day">1 Day Before</SelectItem>
            <SelectItem value="same_day">Same Day</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={handleCreate} disabled={loading} className="w-full">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating...
          </>
        ) : (
          <>
            <Plus className="mr-2 h-4 w-4" />
            Create Reminder
          </>
        )}
      </Button>
    </div>
  );
}

export function BookingRemindersManager() {
  const [open, setOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Mock bookings - in real app, fetch from API
  const mockBookings: Booking[] = [
    {
      id: 1,
      type: "itinerary",
      title: "Shimla Heritage Tour",
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    },
    {
      id: 2,
      type: "hotel",
      title: "Hotel Himalayan Heights",
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    },
  ];

  const { data: reminders = [], isLoading, refetch } = trpc.reminders.getMyReminders.useQuery();

  const deleteMutation = trpc.reminders.deleteReminder.useMutation({
    onSuccess: () => {
      toast.success("Reminder deleted successfully");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete reminder");
    },
  });

  const handleDelete = async (reminderId: number) => {
    if (confirm("Are you sure you want to delete this reminder?")) {
      await deleteMutation.mutateAsync({ reminderId });
    }
  };

  const handleCreateReminder = (booking: Booking) => {
    setSelectedBooking(booking);
    setOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Booking Reminders</h2>
        <p className="text-muted-foreground">Manage reminders for your upcoming bookings</p>
      </div>

      {/* Active Reminders */}
      <Card>
        <CardHeader>
          <CardTitle>Active Reminders</CardTitle>
          <CardDescription>Your scheduled booking reminders</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : reminders.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No reminders yet. Create one below.</p>
          ) : (
            <div className="space-y-3">
              {reminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <Bell className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{reminder.bookingTitle}</p>
                      <p className="text-sm text-muted-foreground">
                        {reminder.reminderType.replace(/_/g, " ")} • {new Date(reminder.bookingDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(reminder.id)}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create New Reminder */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Reminder</CardTitle>
          <CardDescription>Set up reminders for your upcoming bookings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{booking.title}</p>
                  <p className="text-sm text-muted-foreground">{new Date(booking.date).toLocaleDateString()}</p>
                </div>
                <Dialog open={open && selectedBooking?.id === booking.id} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCreateReminder(booking)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Reminder
                    </Button>
                  </DialogTrigger>
                  {selectedBooking?.id === booking.id && (
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create Reminder</DialogTitle>
                        <DialogDescription>Set up a reminder for {booking.title}</DialogDescription>
                      </DialogHeader>
                      <ReminderForm
                        booking={booking}
                        onSuccess={() => {
                          setOpen(false);
                          refetch();
                        }}
                      />
                    </DialogContent>
                  )}
                </Dialog>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
