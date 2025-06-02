
'use client';

import type { Notification } from '@/types';
import NotificationItem from './NotificationItem';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';
import { Inbox, CheckCheck } from 'lucide-react';

interface NotificationsPanelProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDismissNotification: (id: string) => void;
}

const NotificationsPanel = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDismissNotification,
}: NotificationsPanelProps) => {
  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-150px)] sm:max-h-[500px]">
      <div className="flex items-center justify-between p-3 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">Bildirimler</h3>
        {notifications.some(n => !n.isRead) && (
          <Button variant="ghost" size="sm" onClick={onMarkAllAsRead} className="text-xs text-primary hover:text-primary/80">
            <CheckCheck className="h-3.5 w-3.5 mr-1.5" />
            Tümünü Okundu İşaretle
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-muted-foreground">
          <Inbox className="h-12 w-12 mb-3 opacity-50" />
          <p className="text-sm">Henüz yeni bildiriminiz yok.</p>
          <p className="text-xs mt-1">Etkinlikler olduğunda burada görünecekler.</p>
        </div>
      ) : (
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1.5">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClose={onDismissNotification}
                onMarkAsRead={onMarkAsRead}
              />
            ))}
          </div>
        </ScrollArea>
      )}

      <div className="p-2 border-t border-border text-center">
        <Button variant="link" size="sm" asChild className="text-xs text-primary hover:text-primary/80">
          <Link href="/notifications">Tüm Bildirimleri Gör</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotificationsPanel;
