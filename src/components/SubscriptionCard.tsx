'use client';

import { Calendar, Trash2, ExternalLink, Tag } from "lucide-react";
import { formatCurrency, formatDate, daysUntil } from "@/lib/utils";
import { useState } from "react";

interface Subscription {
  id: string;
  serviceName: string;
  amount: number;
  currency: string;
  billingCycle: "monthly" | "yearly";
  nextRenewalDate: string;
  category: string;
  cancellationLink?: string;
}

interface SubscriptionCardProps {
  subscription: Subscription;
  onDelete: (id: string) => void;
}

export function SubscriptionCard({ subscription, onDelete }: SubscriptionCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  
  const days = daysUntil(subscription.nextRenewalDate);
  const isUrgent = days <= 7;
  const isSoon = days <= 30;

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(subscription.id);
    }, 200);
  };

  return (
    <div
      className={`bg-raised border border-border-default rounded-lg p-4 transition-all duration-200 hover:border-border-strong hover:bg-hover ${
        isDeleting ? "opacity-0 scale-95" : "opacity-100"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-text-primary font-medium text-sm mb-1">
            {subscription.serviceName}
          </h3>
          <div className="flex items-center gap-2 text-text-secondary text-xs">
            <Tag className="w-3 h-3" />
            <span>{subscription.category}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-accent font-semibold text-sm">
            {formatCurrency(subscription.amount)}
            <span className="text-text-tertiary text-xs font-normal">/{subscription.billingCycle === "monthly" ? "mo" : "yr"}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-text-secondary text-xs">
          <Calendar className="w-3 h-3" />
          <span>Renews {formatDate(subscription.nextRenewalDate)}</span>
          <span className={`px-1.5 py-0.5 rounded text-[10px] ${
            isUrgent ? "bg-error/20 text-error" : isSoon ? "bg-warning/20 text-warning" : "bg-success/20 text-success"
          }`}>
            {days} days
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {subscription.cancellationLink && (
          <a
            href={subscription.cancellationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs border border-border-default rounded hover:border-accent hover:text-accent transition-colors text-text-secondary"
          >
            <ExternalLink className="w-3 h-3" />
            Cancel
          </a>
        )}
        <button
          onClick={handleDelete}
          className="p-1.5 text-text-tertiary hover:text-error hover:bg-error/10 rounded transition-colors"
          title="Delete subscription"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}