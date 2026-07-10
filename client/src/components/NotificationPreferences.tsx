import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Bell, Info, CheckCircle, AlertCircle, Zap, Gift, AlertTriangle, Mail } from "lucide-react";

export default function NotificationPreferences() {
  const [isLoading, setIsLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    infoEnabled: 1,
    successEnabled: 1,
    warningEnabled: 1,
    errorEnabled: 1,
    promotionalEnabled: 1,
    bookingEnabled: 1,
    alertEnabled: 1,
    emailNotificationsEnabled: 0,
  });

  const getPreferencesQuery = trpc.notification.preferences.get.useQuery();
  const updatePreferencesMutation = trpc.notification.preferences.update.useMutation();

  useEffect(() => {
    if (getPreferencesQuery.data) {
      setPreferences({
        infoEnabled: getPreferencesQuery.data.infoEnabled || 0,
        successEnabled: getPreferencesQuery.data.successEnabled || 0,
        warningEnabled: getPreferencesQuery.data.warningEnabled || 0,
        errorEnabled: getPreferencesQuery.data.errorEnabled || 0,
        promotionalEnabled: getPreferencesQuery.data.promotionalEnabled || 0,
        bookingEnabled: getPreferencesQuery.data.bookingEnabled || 0,
        alertEnabled: getPreferencesQuery.data.alertEnabled || 0,
        emailNotificationsEnabled: getPreferencesQuery.data.emailNotificationsEnabled || 0,
      });
    }
  }, [getPreferencesQuery.data]);

  const handleToggle = async (key: keyof typeof preferences) => {
    const newValue = preferences[key] === 1 ? 0 : 1;
    const newPreferences = { ...preferences, [key]: newValue };
    setPreferences(newPreferences);

    setIsLoading(true);
    try {
      const result = await updatePreferencesMutation.mutateAsync({
        [key]: newValue,
      });
      toast.success("Notification preferences updated!");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to update preferences";
      toast.error(errorMessage);
      // Revert the change
      setPreferences(preferences);
    } finally {
      setIsLoading(false);
    }
  };

  const notificationTypes = [
    {
      key: "infoEnabled" as const,
      label: "Information",
      description: "General information and updates",
      icon: Info,
      color: "text-blue-500",
    },
    {
      key: "successEnabled" as const,
      label: "Success",
      description: "Successful actions and confirmations",
      icon: CheckCircle,
      color: "text-green-500",
    },
    {
      key: "warningEnabled" as const,
      label: "Warnings",
      description: "Important warnings and alerts",
      icon: AlertTriangle,
      color: "text-yellow-500",
    },
    {
      key: "errorEnabled" as const,
      label: "Errors",
      description: "Error messages and issues",
      icon: AlertCircle,
      color: "text-red-500",
    },
    {
      key: "bookingEnabled" as const,
      label: "Bookings",
      description: "Booking confirmations and updates",
      icon: Bell,
      color: "text-purple-500",
    },
    {
      key: "promotionalEnabled" as const,
      label: "Promotions",
      description: "Special offers and promotions",
      icon: Gift,
      color: "text-pink-500",
    },
    {
      key: "alertEnabled" as const,
      label: "Alerts",
      description: "Critical alerts and notifications",
      icon: Zap,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Notification Preferences</h2>
        <p className="text-muted-foreground">Customize which notifications you want to receive</p>
      </div>

      <Card className="p-6 border-border">
        <div className="space-y-4">
          {notificationTypes.map(({ key, label, description, icon: Icon, color }) => (
            <div key={key} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors">
              <div className="flex items-center gap-4 flex-1">
                <Icon className={`w-5 h-5 ${color}`} />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </div>
              <Switch
                checked={preferences[key] === 1}
                onCheckedChange={() => handleToggle(key)}
                disabled={isLoading}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 border-border bg-accent/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Mail className="w-5 h-5 text-foreground" />
            <div>
              <p className="font-medium text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive important updates via email</p>
            </div>
          </div>
          <Switch
            checked={preferences.emailNotificationsEnabled === 1}
            onCheckedChange={() => handleToggle("emailNotificationsEnabled")}
            disabled={isLoading}
          />
        </div>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => {
            getPreferencesQuery.refetch();
            toast.info("Preferences refreshed");
          }}
          disabled={isLoading}
        >
          Reset to Saved
        </Button>
      </div>
    </div>
  );
}
