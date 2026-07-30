import { useState } from 'react';
import { Bell, Send, History, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Notification {
  id: string;
  type: 'doctor-arrived' | 'queue-update' | 'session-start' | 'custom';
  message: string;
  timestamp: string;
  status: 'sent' | 'pending' | 'failed';
}

const Notifications = () => {
  const { toast } = useToast();
  const [notificationType, setNotificationType] = useState<string>('doctor-arrived');
  const [customMessage, setCustomMessage] = useState('');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'doctor-arrived',
      message: 'Dr. Samantha Perera has arrived',
      timestamp: new Date().toISOString(),
      status: 'sent',
    },
    {
      id: '2',
      type: 'queue-update',
      message: 'Now serving queue number 5',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      status: 'sent',
    },
  ]);

  const notificationTemplates = {
    'doctor-arrived': 'Doctor has arrived and is ready to see patients',
    'queue-update': 'Queue number has been updated',
    'session-start': 'Session has started. Queue updates are now live',
    'custom': '',
  };

  const handleSendNotification = () => {
    let message = '';
    
    if (notificationType === 'custom') {
      if (!customMessage.trim()) {
        toast({
          title: 'Error',
          description: 'Please enter a custom message',
          variant: 'destructive',
        });
        return;
      }
      message = customMessage;
    } else {
      message = notificationTemplates[notificationType as keyof typeof notificationTemplates];
    }

    const newNotification: Notification = {
      id: Date.now().toString(),
      type: notificationType as Notification['type'],
      message,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };

    setNotifications((prev) => [newNotification, ...prev]);
    setCustomMessage('');

    toast({
      title: 'Notification sent',
      description: 'Notification has been sent to all patients',
    });
  };

  const getStatusIcon = (status: Notification['status']) => {
    switch (status) {
      case 'sent':
        return <CheckCircle2 className="h-4 w-4 text-success" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-warning" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-destructive" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">Notifications</h1>
        <p className="text-muted-foreground">Send notifications to patients</p>
      </div>

      {/* Send Notification Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Send Notification</CardTitle>
          <CardDescription>Trigger notifications for patients</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="type">Notification Type</Label>
              <Select value={notificationType} onValueChange={setNotificationType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select notification type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="doctor-arrived">Doctor Arrived</SelectItem>
                  <SelectItem value="queue-update">Queue Update</SelectItem>
                  <SelectItem value="session-start">Session Started</SelectItem>
                  <SelectItem value="custom">Custom Message</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {notificationType === 'custom' ? (
              <div className="grid gap-2">
                <Label htmlFor="message">Custom Message</Label>
                <Textarea
                  id="message"
                  placeholder="Enter your custom notification message..."
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={4}
                />
              </div>
            ) : (
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">
                  Preview: {notificationTemplates[notificationType as keyof typeof notificationTemplates]}
                </p>
              </div>
            )}

            <Button onClick={handleSendNotification} size="lg" className="w-full">
              <Send className="mr-2 h-4 w-4" />
              Send Notification
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Notification History</CardTitle>
              <CardDescription>Recent notifications sent</CardDescription>
            </div>
            <Badge variant="outline">{notifications.length} total</Badge>
          </div>
        </CardHeader>
        <CardContent>
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No notifications sent yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="flex items-start justify-between rounded-lg border p-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(notification.status)}
                      <Badge variant="outline" className="text-xs">
                        {notification.type.replace('-', ' ')}
                      </Badge>
                    </div>
                    <p className="font-medium">{notification.message}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {formatTimestamp(notification.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;

