/**
 * Analytics Tracking Module
 * Tracks user engagement, page views, chat usage, and key metrics
 */

interface PageViewEvent {
  timestamp: number;
  page: string;
  userId?: string;
  sessionId: string;
  referrer?: string;
  userAgent?: string;
}

interface ChatEngagementEvent {
  timestamp: number;
  eventType: 'chat_opened' | 'chat_closed' | 'message_sent' | 'quick_reply_clicked';
  userId?: string;
  sessionId: string;
  messageLength?: number;
  responseTime?: number;
}

interface UserEngagementMetrics {
  totalPageViews: number;
  uniqueUsers: number;
  totalChatSessions: number;
  totalMessagesExchanged: number;
  averageSessionDuration: number;
  chatEngagementRate: number;
  mostVisitedPages: { page: string; count: number }[];
  lastUpdated: number;
}

class AnalyticsTracker {
  private pageViews: PageViewEvent[] = [];
  private chatEvents: ChatEngagementEvent[] = [];
  private readonly maxEventsSize = 50000;

  /**
   * Track page view
   */
  trackPageView(
    page: string,
    sessionId: string,
    userId?: string,
    referrer?: string,
    userAgent?: string
  ): void {
    const event: PageViewEvent = {
      timestamp: Date.now(),
      page,
      userId,
      sessionId,
      referrer,
      userAgent,
    };

    this.pageViews.push(event);

    if (this.pageViews.length > this.maxEventsSize) {
      this.pageViews = this.pageViews.slice(-this.maxEventsSize);
    }

    console.log(`[Analytics] Page view: ${page}`);
  }

  /**
   * Track chat engagement
   */
  trackChatEvent(
    eventType: ChatEngagementEvent['eventType'],
    sessionId: string,
    userId?: string,
    messageLength?: number,
    responseTime?: number
  ): void {
    const event: ChatEngagementEvent = {
      timestamp: Date.now(),
      eventType,
      userId,
      sessionId,
      messageLength,
      responseTime,
    };

    this.chatEvents.push(event);

    if (this.chatEvents.length > this.maxEventsSize) {
      this.chatEvents = this.chatEvents.slice(-this.maxEventsSize);
    }

    console.log(`[Analytics] Chat event: ${eventType}`);
  }

  /**
   * Get engagement metrics
   */
  getEngagementMetrics(): UserEngagementMetrics {
    const uniqueUsers = new Set(this.pageViews.map((pv) => pv.userId).filter(Boolean)).size;
    const uniqueSessions = new Set(this.chatEvents.map((ce) => ce.sessionId)).size;
    const totalMessages = this.chatEvents.filter((ce) => ce.eventType === 'message_sent').length;

    // Calculate most visited pages
    const pageVisitCounts: { [key: string]: number } = {};
    this.pageViews.forEach((pv) => {
      pageVisitCounts[pv.page] = (pageVisitCounts[pv.page] || 0) + 1;
    });

    const mostVisitedPages = Object.entries(pageVisitCounts)
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Calculate chat engagement rate
    const chatEngagementRate =
      this.pageViews.length > 0
        ? (this.chatEvents.filter((ce) => ce.eventType === 'chat_opened').length /
            this.pageViews.length) *
          100
        : 0;

    // Calculate average session duration (simplified)
    const avgSessionDuration = this.pageViews.length > 0 ? 5 * 60 * 1000 : 0; // 5 minutes default

    return {
      totalPageViews: this.pageViews.length,
      uniqueUsers,
      totalChatSessions: uniqueSessions,
      totalMessagesExchanged: totalMessages,
      averageSessionDuration: avgSessionDuration,
      chatEngagementRate,
      mostVisitedPages,
      lastUpdated: Date.now(),
    };
  }

  /**
   * Get page view stats for a specific page
   */
  getPageStats(page: string): { views: number; uniqueUsers: number; lastViewed: number } {
    const pageEvents = this.pageViews.filter((pv) => pv.page === page);
    const uniqueUsers = new Set(pageEvents.map((pv) => pv.userId).filter(Boolean)).size;
    const lastViewed = pageEvents.length > 0 ? pageEvents[pageEvents.length - 1].timestamp : 0;

    return {
      views: pageEvents.length,
      uniqueUsers,
      lastViewed,
    };
  }

  /**
   * Get chat stats
   */
  getChatStats(): {
    totalChatOpens: number;
    totalMessages: number;
    averageMessagesPerSession: number;
    quickRepliesUsed: number;
  } {
    const chatOpens = this.chatEvents.filter((ce) => ce.eventType === 'chat_opened').length;
    const messages = this.chatEvents.filter((ce) => ce.eventType === 'message_sent').length;
    const sessions = new Set(this.chatEvents.map((ce) => ce.sessionId)).size;
    const quickReplies = this.chatEvents.filter((ce) => ce.eventType === 'quick_reply_clicked')
      .length;

    return {
      totalChatOpens: chatOpens,
      totalMessages: messages,
      averageMessagesPerSession: sessions > 0 ? messages / sessions : 0,
      quickRepliesUsed: quickReplies,
    };
  }

  /**
   * Get recent events (last N minutes)
   */
  getRecentEvents(minutes: number = 60): {
    pageViews: PageViewEvent[];
    chatEvents: ChatEngagementEvent[];
  } {
    const cutoffTime = Date.now() - minutes * 60 * 1000;

    return {
      pageViews: this.pageViews.filter((pv) => pv.timestamp >= cutoffTime),
      chatEvents: this.chatEvents.filter((ce) => ce.timestamp >= cutoffTime),
    };
  }

  /**
   * Clear all analytics data
   */
  clearAnalytics(): void {
    this.pageViews = [];
    this.chatEvents = [];
  }
}

// Export singleton instance
export const analyticsTracker = new AnalyticsTracker();
