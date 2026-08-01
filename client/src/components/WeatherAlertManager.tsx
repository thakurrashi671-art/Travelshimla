import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Bell, Trash2, ToggleLeft, ToggleRight, Plus } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

interface WeatherAlertManagerProps {
  attractionId: string;
  attractionName: string;
}

export default function WeatherAlertManager({ attractionId, attractionName }: WeatherAlertManagerProps) {
  const { isAuthenticated } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [alertType, setAlertType] = useState<'temperature' | 'rain' | 'wind' | 'visibility' | 'all'>('temperature');
  const [condition, setCondition] = useState('below_10');
  const [threshold, setThreshold] = useState<number | undefined>();
  const [notificationMethod, setNotificationMethod] = useState<'email' | 'push' | 'both'>('both');

  // Fetch user's alerts
  const { data: alerts = [], isLoading: alertsLoading, refetch: refetchAlerts } = trpc.weatherAlerts.getMyAlerts.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Create alert mutation
  const createAlertMutation = trpc.weatherAlerts.create.useMutation({
    onSuccess: () => {
      setShowForm(false);
      setAlertType('temperature');
      setCondition('below_10');
      setThreshold(undefined);
      setNotificationMethod('both');
      refetchAlerts();
    },
  });

  // Delete alert mutation
  const deleteAlertMutation = trpc.weatherAlerts.delete.useMutation({
    onSuccess: () => {
      refetchAlerts();
    },
  });

  // Deactivate alert mutation
  const deactivateAlertMutation = trpc.weatherAlerts.deactivate.useMutation({
    onSuccess: () => {
      refetchAlerts();
    },
  });

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    await createAlertMutation.mutateAsync({
      attractionId,
      attractionName,
      alertType,
      condition,
      threshold,
      notificationMethod,
    });
  };

  const attractionAlerts = alerts.filter(
    (alert) => alert.attractionId === attractionId
  );

  if (!isAuthenticated) {
    return (
      <Card className="p-4 bg-blue-50 border-blue-200">
        <p className="text-sm text-blue-800">
          Sign in to set up weather alerts for this attraction.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Active Alerts */}
      {attractionAlerts.length > 0 && (
        <Card className="p-4 bg-emerald-50 border-emerald-200">
          <h4 className="font-semibold text-emerald-900 mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Your Weather Alerts ({attractionAlerts.length})
          </h4>
          <div className="space-y-2">
            {attractionAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between bg-white p-3 rounded-lg border border-emerald-200"
              >
                <div className="flex-1">
                  <p className="font-medium text-slate-900 text-sm">
                    {alert.alertType.charAt(0).toUpperCase() + alert.alertType.slice(1)} Alert
                  </p>
                  <p className="text-xs text-slate-600">
                    {alert.condition}
                    {alert.threshold && ` (${alert.threshold})`}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Notification: {alert.notificationMethod}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => deactivateAlertMutation.mutate({ alertId: alert.id })}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Deactivate alert"
                  >
                    {alert.isActive ? (
                      <ToggleRight className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <ToggleLeft className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                  <button
                    onClick={() => deleteAlertMutation.mutate({ alertId: alert.id })}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete alert"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Create New Alert Form */}
      {!showForm ? (
        <Button
          onClick={() => setShowForm(true)}
          variant="outline"
          className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Weather Alert
        </Button>
      ) : (
        <Card className="p-4 bg-slate-50 border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-4">Set Up Weather Alert</h4>
          <form onSubmit={handleCreateAlert} className="space-y-4">
            {/* Alert Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Alert Type
              </label>
              <select
                value={alertType}
                onChange={(e) => setAlertType(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="temperature">Temperature</option>
                <option value="rain">Rain</option>
                <option value="wind">Wind Speed</option>
                <option value="visibility">Visibility</option>
                <option value="all">All Conditions</option>
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {alertType === 'temperature' && (
                  <>
                    <option value="below_0">Below 0°C</option>
                    <option value="below_10">Below 10°C</option>
                    <option value="above_30">Above 30°C</option>
                    <option value="above_35">Above 35°C</option>
                  </>
                )}
                {alertType === 'rain' && (
                  <>
                    <option value="light_rain">Light Rain</option>
                    <option value="moderate_rain">Moderate Rain</option>
                    <option value="heavy_rain">Heavy Rain</option>
                  </>
                )}
                {alertType === 'wind' && (
                  <>
                    <option value="light_wind">Light Wind (5-15 km/h)</option>
                    <option value="moderate_wind">Moderate Wind (15-30 km/h)</option>
                    <option value="strong_wind">Strong Wind (30+ km/h)</option>
                  </>
                )}
                {alertType === 'visibility' && (
                  <>
                    <option value="low_visibility">Low Visibility (&lt;2 km)</option>
                    <option value="moderate_visibility">Moderate Visibility (2-5 km)</option>
                  </>
                )}
                {alertType === 'all' && (
                  <option value="any_change">Any Change</option>
                )}
              </select>
            </div>

            {/* Threshold */}
            {(alertType === 'temperature' || alertType === 'wind') && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Threshold Value (Optional)
                </label>
                <input
                  type="number"
                  value={threshold || ''}
                  onChange={(e) => setThreshold(e.target.value ? Number(e.target.value) : undefined)}
                  placeholder={alertType === 'temperature' ? 'e.g., 10' : 'e.g., 20'}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            )}

            {/* Notification Method */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Notification Method
              </label>
              <select
                value={notificationMethod}
                onChange={(e) => setNotificationMethod(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="email">Email</option>
                <option value="push">Push Notification</option>
                <option value="both">Both</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={createAlertMutation.isPending}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {createAlertMutation.isPending ? 'Creating...' : 'Create Alert'}
              </Button>
              <Button
                type="button"
                onClick={() => setShowForm(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>

            {createAlertMutation.error && (
              <p className="text-sm text-red-600">
                {createAlertMutation.error.message}
              </p>
            )}
          </form>
        </Card>
      )}
    </div>
  );
}
