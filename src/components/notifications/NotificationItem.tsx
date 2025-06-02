
'use client';

import type { Notification } from '@/types';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface NotificationItemProps {
  notification: Notification;
  onClose: (id: string) => void;
  onMarkAsRead: (id: string) => void;
}

const NotificationItem = ({ notification, onClose, onMarkAsRead }: NotificationItemProps) => {
  const getNotificationStyles = (type: Notification['type']) => {
    switch (type) {
      case 'generic_primary': // Purple from image
        return 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700 dark:bg-purple-800/30 dark:hover:bg-purple-800/50 dark:border-purple-700 dark:text-purple-300';
      case 'generic_secondary': // Orange from image
        return 'bg-orange-50 hover:bg-orange-100 border-orange-200 text-orange-700 dark:bg-orange-800/30 dark:hover:bg-orange-800/50 dark:border-orange-700 dark:text-orange-300';
      case 'generic_warning': // Yellow from image
        return 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200 text-yellow-700 dark:bg-yellow-800/30 dark:hover:bg-yellow-800/50 dark:border-yellow-700 dark:text-yellow-300';
      case 'generic_danger': // Red from image
        return 'bg-red-50 hover:bg-red-100 border-red-200 text-red-700 dark:bg-red-800/30 dark:hover:bg-red-800/50 dark:border-red-700 dark:text-red-300';
      case 'generic_info': // Blue from image
        return 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700 dark:bg-blue-800/30 dark:hover:bg-blue-800/50 dark:border-blue-700 dark:text-blue-300';
      case 'default': // Gray from image
      default:
        return 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 dark:bg-slate-800/30 dark:hover:bg-slate-800/50 dark:border-slate-700 dark:text-slate-300';
    }
  };

  const timeAgo = formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true, locale: tr });

  const handleItemClick = () => {
    if (!notification.isRead) {
      onMarkAsRead(notification.id);
    }
    // Navigation will be handled by Link component if link exists
  };

  const content = (
    <div
      className={cn(
        "relative flex items-start space-x-3 p-3 rounded-lg border transition-colors",
        getNotificationStyles(notification.type),
        notification.isRead ? 'opacity-70' : 'opacity-100'
      )}
      onClick={!notification.link ? handleItemClick : undefined} // Mark as read if not a link
    >
      {!notification.isRead && (
        <span className="absolute left-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-primary" />
      )}
      {notification.avatarUrl && (
        <Avatar className={cn("h-8 w-8 flex-shrink-0", notification.isRead ? '' : 'ml-2')}>
          <AvatarImage src={notification.avatarUrl} alt={notification.triggerUser?.username || 'Notification Avatar'} data-ai-hint={notification.avatarHint || "user avatar"} />
          <AvatarFallback>{notification.triggerUser?.username?.substring(0,1).toUpperCase() || 'N'}</AvatarFallback>
        </Avatar>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold">{notification.title}</p>
        <p className="text-xs truncate">{notification.message}</p>
        <p className="text-xs opacity-70 mt-0.5">{timeAgo}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 text-current opacity-50 hover:opacity-100 flex-shrink-0"
        onClick={(e) => {
          e.stopPropagation(); // Prevent item click when closing
          onClose(notification.id);
        }}
        aria-label="Bildirimi kapat"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );

  return notification.link ? (
    <Link href={notification.link} onClick={handleItemClick} className="block focus:outline-none focus:ring-2 focus:ring-ring rounded-lg">
      {content}
    </Link>
  ) : (
    content
  );
};

export default NotificationItem;
