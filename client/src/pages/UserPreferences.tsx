import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowLeft, Bell, Clock, Mail, MessageSquare, Smartphone, Save, RotateCcw } from "lucide-react";
import { useLocation } from "wouter";

export default function UserPreferences() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [isSaving, setIsSaving] = useState(false);

  // Notification channel preferences
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [inAppEnabled, setInAppEnabled] = useState(true);

  // Quiet hours
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
  const [quietHoursStart, setQuietHoursStart] = useState("22:00");
  const [quietHoursEnd, setQuietHoursEnd] = useState("08:00");

  // Notification types
  const [bookingReminders, setBookingReminders] = useState(true);
  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [newFeatures, setNewFeatures] = useState(true);

  // Advanced settings
  const [unsubscribeAll, setUnsubscribeAll] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);

  // Fetch user preferences
  const { data: preferences, isLoading } = trpc.reminders.getPreferences.useQuery(
    undefined,
    { enabled: isAuthenticated && !!user?.id }
  );

  // Update preferences mutation
  const updatePreferencesMutation = trpc.reminders.updatePreferences.useMutation({
    onSuccess: () => {
      toast.success("Preferences saved successfully!");
      setIsSaving(false);
    },
    onError: (error) => {
      toast.error(`Failed to save preferences: ${error.message}`);
      setIsSaving(false);
    },
  });

  // Load preferences on mount
  useEffect(() => {
    if (preferences) {
      setEmailEnabled(preferences.emailReminders ?? true);
      setSmsEnabled(preferences.smsReminders ?? true);
      setPushEnabled(preferences.pushReminders ?? true);
      setInAppEnabled(preferences.inAppReminders ?? true);
      setQuietHoursEnabled(preferences.quietHoursEnabled ?? false);
      setQuietHoursStart(preferences.quietHoursStart || "22:00");
      setQuietHoursEnd(preferences.quietHoursEnd || "08:00");
      setBookingReminders(preferences.oneWeekBefore ?? true);
      setWeatherAlerts(preferences.threeDaysBefore ?? true);
      setPromotions(preferences.oneDayBefore ?? false);
      setNewFeatures(preferences.oneDayBefore ?? true);
    }
  }, [preferences]);

  const handleSavePreferences = async () => {
    if (!user?.id) {
      toast.error("User not authenticated");
      return;
    }

    setIsSaving(true);
    updatePreferencesMutation.mutate({
      emailReminders: emailEnabled,
      smsReminders: smsEnabled,
      pushReminders: pushEnabled,
      inAppReminders: inAppEnabled,
      quietHoursEnabled,
      quietHoursStart,
      quietHoursEnd,
      oneWeekBefore: bookingReminders,
      threeDaysBefore: weatherAlerts,
      oneDayBefore: promotions,
    });
  };

  const handleResetToDefaults = () => {
    setEmailEnabled(true);
    setSmsEnabled(true);
    setPushEnabled(true);
    setInAppEnabled(true);
    setQuietHoursEnabled(false);
    setQuietHoursStart("22:00");
    setQuietHoursEnd("08:00");
    setBookingReminders(true);
    setWeatherAlerts(true);
    setPromotions(false);
    setNewFeatures(true);
    toast.info("Reset to default preferences");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-900">Authentication Required</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-800 mb-4">Please log in to access your preferences.</p>
              <Button onClick={() => setLocation("/")} className="bg-red-600 hover:bg-red-700">
                Go to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
          <p className="mt-4 text-slate-600">Loading preferences...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            className="hover:bg-slate-200"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Notification Preferences</h1>
            <p className="text-slate-600 mt-1">Customize how you receive updates from Travel Shimla</p>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="channels" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="channels" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Channels</span>
            </TabsTrigger>
            <TabsTrigger value="quiet-hours" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="hidden sm:inline">Quiet Hours</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Types</span>
            </TabsTrigger>
            <TabsTrigger value="advanced" className="flex items-center gap-2">
              <Smartphone className="h-4 w-4" />
              <span className="hidden sm:inline">Advanced</span>
            </TabsTrigger>
          </TabsList>

          {/* Notification Channels Tab */}
          <TabsContent value="channels">
            <Card>
              <CardHeader>
                <CardTitle>Notification Channels</CardTitle>
                <CardDescription>Choose how you want to receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <Label className="text-base font-semibold cursor-pointer">Email Notifications</Label>
                      <p className="text-sm text-slate-600 mt-1">Receive updates via email</p>
                    </div>
                  </div>
                  <Switch checked={emailEnabled} onCheckedChange={setEmailEnabled} />
                </div>

                {/* SMS */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-green-600" />
                    <div>
                      <Label className="text-base font-semibold cursor-pointer">SMS Notifications</Label>
                      <p className="text-sm text-slate-600 mt-1">Receive updates via text message</p>
                    </div>
                  </div>
                  <Switch checked={smsEnabled} onCheckedChange={setSmsEnabled} />
                </div>

                {/* Push Notifications */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-purple-600" />
                    <div>
                      <Label className="text-base font-semibold cursor-pointer">Push Notifications</Label>
                      <p className="text-sm text-slate-600 mt-1">Receive browser/app notifications</p>
                    </div>
                  </div>
                  <Switch checked={pushEnabled} onCheckedChange={setPushEnabled} />
                </div>

                {/* In-App Notifications */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-orange-600" />
                    <div>
                      <Label className="text-base font-semibold cursor-pointer">In-App Notifications</Label>
                      <p className="text-sm text-slate-600 mt-1">See notifications in the app</p>
                    </div>
                  </div>
                  <Switch checked={inAppEnabled} onCheckedChange={setInAppEnabled} />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                  <p className="text-sm text-blue-900">
                    💡 <strong>Tip:</strong> You can enable multiple channels to ensure you never miss important updates.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quiet Hours Tab */}
          <TabsContent value="quiet-hours">
            <Card>
              <CardHeader>
                <CardTitle>Quiet Hours</CardTitle>
                <CardDescription>Set a time window when you don't want to receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label className="text-base font-semibold cursor-pointer">Enable Quiet Hours</Label>
                    <p className="text-sm text-slate-600 mt-1">Pause notifications during specific hours</p>
                  </div>
                  <Switch checked={quietHoursEnabled} onCheckedChange={setQuietHoursEnabled} />
                </div>

                {quietHoursEnabled && (
                  <div className="space-y-4 p-4 bg-slate-50 rounded-lg border">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="start-time" className="text-sm font-semibold">
                          Start Time
                        </Label>
                        <Input
                          id="start-time"
                          type="time"
                          value={quietHoursStart}
                          onChange={(e) => setQuietHoursStart(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="end-time" className="text-sm font-semibold">
                          End Time
                        </Label>
                        <Input
                          id="end-time"
                          type="time"
                          value={quietHoursEnd}
                          onChange={(e) => setQuietHoursEnd(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded p-3">
                      <p className="text-sm text-amber-900">
                        📵 Notifications will be paused from <strong>{quietHoursStart}</strong> to{" "}
                        <strong>{quietHoursEnd}</strong>
                      </p>
                    </div>
                  </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    💡 <strong>Tip:</strong> Set quiet hours during your sleep time or work hours to avoid distractions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Types Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Types</CardTitle>
                <CardDescription>Choose which types of notifications you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Booking Reminders */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div>
                    <Label className="text-base font-semibold cursor-pointer">Booking Reminders</Label>
                    <p className="text-sm text-slate-600 mt-1">Reminders for upcoming bookings and tours</p>
                  </div>
                  <Switch checked={bookingReminders} onCheckedChange={setBookingReminders} />
                </div>

                {/* Weather Alerts */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div>
                    <Label className="text-base font-semibold cursor-pointer">Weather Alerts</Label>
                    <p className="text-sm text-slate-600 mt-1">Weather updates for your destinations</p>
                  </div>
                  <Switch checked={weatherAlerts} onCheckedChange={setWeatherAlerts} />
                </div>

                {/* Promotions */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div>
                    <Label className="text-base font-semibold cursor-pointer">Promotions & Offers</Label>
                    <p className="text-sm text-slate-600 mt-1">Special deals and exclusive discounts</p>
                  </div>
                  <Switch checked={promotions} onCheckedChange={setPromotions} />
                </div>

                {/* New Features */}
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition">
                  <div>
                    <Label className="text-base font-semibold cursor-pointer">New Features</Label>
                    <p className="text-sm text-slate-600 mt-1">Updates about new features and improvements</p>
                  </div>
                  <Switch checked={newFeatures} onCheckedChange={setNewFeatures} />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    💡 <strong>Tip:</strong> Keep booking reminders enabled to never miss your tours!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advanced Settings Tab */}
          <TabsContent value="advanced">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Settings</CardTitle>
                <CardDescription>Manage your account and data preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Unsubscribe from all */}
                <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold cursor-pointer text-red-900">
                        Unsubscribe from All
                      </Label>
                      <p className="text-sm text-red-800 mt-1">
                        Disable all notifications except critical account alerts
                      </p>
                    </div>
                    <Switch
                      checked={unsubscribeAll}
                      onCheckedChange={setUnsubscribeAll}
                      className="data-[state=checked]:bg-red-600"
                    />
                  </div>
                </div>

                {/* Delete Account */}
                <div className="p-4 border border-red-300 rounded-lg bg-red-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold cursor-pointer text-red-900">
                        Delete Account
                      </Label>
                      <p className="text-sm text-red-800 mt-1">
                        Permanently delete your account and all associated data
                      </p>
                    </div>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure? This action cannot be undone. All your data will be permanently deleted."
                          )
                        ) {
                          toast.error("Account deletion is not yet implemented");
                        }
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm text-amber-900">
                    ⚠️ <strong>Warning:</strong> These actions are irreversible. Please proceed with caution.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8 sticky bottom-4">
          <Button
            variant="outline"
            onClick={handleResetToDefaults}
            className="flex items-center gap-2"
            disabled={isSaving}
          >
            <RotateCcw className="h-4 w-4" />
            Reset to Defaults
          </Button>
          <Button
            onClick={handleSavePreferences}
            className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700"
            disabled={isSaving}
          >
            <Save className="h-4 w-4" />
            {isSaving ? "Saving..." : "Save Preferences"}
          </Button>
        </div>
      </div>
    </div>
  );
}
