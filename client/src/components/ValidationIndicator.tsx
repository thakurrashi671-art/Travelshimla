import { Check, X, Loader2 } from 'lucide-react';
import { ValidationStatus } from '@/lib/validation';

interface ValidationIndicatorProps {
  status: ValidationStatus;
  message?: string;
  showMessage?: boolean;
}

/**
 * Real-time validation indicator component
 * Shows status icon and optional message as user types
 */
export function ValidationIndicator({
  status,
  message,
  showMessage = true,
}: ValidationIndicatorProps) {
  if (status === 'idle') {
    return null;
  }

  const getIcon = () => {
    switch (status) {
      case 'valid':
        return (
          <Check className="w-4 h-4 text-green-600 animate-in fade-in duration-200" />
        );
      case 'invalid':
        return (
          <X className="w-4 h-4 text-red-600 animate-in fade-in duration-200" />
        );
      case 'validating':
        return (
          <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
        );
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'valid':
        return 'text-green-600';
      case 'invalid':
        return 'text-red-600';
      case 'validating':
        return 'text-blue-600';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusBg = () => {
    switch (status) {
      case 'valid':
        return 'bg-green-50';
      case 'invalid':
        return 'bg-red-50';
      case 'validating':
        return 'bg-blue-50';
      default:
        return 'bg-transparent';
    }
  };

  return (
    <div className={`animate-in fade-in slide-in-from-top-1 duration-200 flex items-start gap-2 mt-2 p-2 rounded ${getStatusBg()}`}>
      <div className="flex-shrink-0 mt-0.5">
        {getIcon()}
      </div>
      {showMessage && message && (
        <p className={`text-sm ${getStatusColor()}`}>
          {message}
        </p>
      )}
    </div>
  );
}

/**
 * Inline validation status badge for field labels
 */
export function ValidationBadge({ status }: { status: ValidationStatus }) {
  if (status === 'idle') {
    return null;
  }

  const getBadgeColor = () => {
    switch (status) {
      case 'valid':
        return 'bg-green-100 text-green-800';
      case 'invalid':
        return 'bg-red-100 text-red-800';
      case 'validating':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'valid':
        return '✓ Valid';
      case 'invalid':
        return '✗ Invalid';
      case 'validating':
        return '⟳ Checking...';
      default:
        return '';
    }
  };

  return (
    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getBadgeColor()} animate-in fade-in duration-200`}>
      {getStatusText()}
    </span>
  );
}

/**
 * Field validation status with icon in input
 */
export function FieldValidationIcon({ status }: { status: ValidationStatus }) {
  if (status === 'idle') {
    return null;
  }

  const getIcon = () => {
    switch (status) {
      case 'valid':
        return (
          <Check className="w-5 h-5 text-green-600" />
        );
      case 'invalid':
        return (
          <X className="w-5 h-5 text-red-600" />
        );
      case 'validating':
        return (
          <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute right-3 top-3 pointer-events-none animate-in fade-in duration-200">
      {getIcon()}
    </div>
  );
}

/**
 * Comprehensive validation feedback component
 * Combines icon, message, and status badge
 */
export function ValidationFeedback({
  status,
  message,
  showBadge = false,
}: {
  status: ValidationStatus;
  message?: string;
  showBadge?: boolean;
}) {
  return (
    <div className="space-y-1">
      {showBadge && <ValidationBadge status={status} />}
      <ValidationIndicator status={status} message={message} />
    </div>
  );
}
