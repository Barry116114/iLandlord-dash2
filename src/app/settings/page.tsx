"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Toaster } from "@/components/ui/toaster";
import { toast } from "@/hooks/use-toast";
import { User, BellRing, Save, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Define the form validation schemas
const accountFormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(6, { message: "Please enter a valid phone number." }).max(20, { message: "Phone number is too long." }),
  companyName: z.string().optional(),
  landlordId: z.string().optional(),
});

const notificationFormSchema = z.object({
  rentReminders: z.boolean(),
  leaseRenewals: z.boolean(),
  maintenanceAlerts: z.boolean(),
  paymentConfirmations: z.boolean(),
});

// Define types for our settings
interface AccountSettings {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  landlordId?: string;
}

interface NotificationSettings {
  rentReminders: boolean;
  leaseRenewals: boolean;
  maintenanceAlerts: boolean;
  paymentConfirmations: boolean;
}

interface Settings {
  account: AccountSettings;
  notifications: NotificationSettings;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    account: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      landlordId: "",
    },
    notifications: {
      rentReminders: true,
      leaseRenewals: true,
      maintenanceAlerts: false,
      paymentConfirmations: true,
    },
  });

  // Account form
  const accountForm = useForm<AccountSettings>({
    resolver: zodResolver(accountFormSchema),
    defaultValues: settings.account,
  });

  // Notification form
  const notificationForm = useForm<NotificationSettings>({
    resolver: zodResolver(notificationFormSchema),
    defaultValues: settings.notifications,
  });

  // Client-side only mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load settings from localStorage on component mount (client-side only)
  useEffect(() => {
    if (!isClient) return;

    try {
      const storedSettings = localStorage.getItem("settings");
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings) as Settings;
        setSettings(parsedSettings);
        // Reset forms with loaded data
        accountForm.reset(parsedSettings.account);
        notificationForm.reset(parsedSettings.notifications);
      }
    } catch (error) {
      console.error("Error parsing settings from localStorage:", error);
      toast({
        title: "Error loading settings",
        description: "There was a problem loading your saved settings.",
        variant: "destructive",
      });
    }
  }, [isClient]); // Remove form reset functions from dependencies

  // Save account settings
  const onAccountSubmit = (data: AccountSettings) => {
    if (!isClient) return;

    setIsLoading(true);
    try {
      const updatedSettings = {
        ...settings,
        account: data,
      };
      localStorage.setItem("settings", JSON.stringify(updatedSettings));
      setSettings(updatedSettings);
      toast({
        title: "Account settings saved",
        description: "Your account information has been updated successfully.",
      });
    } catch (error) {
      console.error("Error saving account settings:", error);
      toast({
        title: "Error saving settings",
        description: "There was a problem saving your account settings.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Save notification settings
  const onNotificationSubmit = (data: NotificationSettings) => {
    if (!isClient) return;

    setIsLoading(true);
    try {
      const updatedSettings = {
        ...settings,
        notifications: data,
      };
      localStorage.setItem("settings", JSON.stringify(updatedSettings));
      setSettings(updatedSettings);
      toast({
        title: "Notification preferences saved",
        description: "Your notification preferences have been updated successfully.",
      });
    } catch (error) {
      console.error("Error saving notification settings:", error);
      toast({
        title: "Error saving settings",
        description: "There was a problem saving your notification preferences.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Loading your preferences...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and notification preferences
          </p>
        </div>
      </div>

      <Tabs
        defaultValue="account"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full md:w-auto grid-cols-2 md:inline-flex">
          <TabsTrigger value="account" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Account</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <BellRing className="h-4 w-4" />
            <span>Notifications</span>
          </TabsTrigger>
        </TabsList>

        {/* Account Information Tab */}
        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>
                Update your personal and contact information.
              </CardDescription>
            </CardHeader>
            <Form {...accountForm}>
              <form onSubmit={accountForm.handleSubmit(onAccountSubmit)}>
                <CardContent className="space-y-4">
                  <FormField
                    control={accountForm.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={accountForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john.doe@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={accountForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={accountForm.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Name (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="ABC Properties" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={accountForm.control}
                      name="landlordId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Landlord ID (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="LID-12345" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Alert className="mt-4 bg-blue-50">
                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                    <AlertDescription className="text-blue-700">
                      Your account information is stored locally and is only used within this application.
                    </AlertDescription>
                  </Alert>
                </CardContent>
                <CardFooter className="flex justify-between border-t px-6 py-4">
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => accountForm.reset(settings.account)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex items-center gap-2"
                    disabled={isLoading || !accountForm.formState.isDirty}
                  >
                    <Save className="h-4 w-4" />
                    {isLoading ? "Saving..." : "Save Account Settings"}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
        </TabsContent>

        {/* Notification Preferences Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Configure how and when you receive notifications.
              </CardDescription>
            </CardHeader>
            <Form {...notificationForm}>
              <form onSubmit={notificationForm.handleSubmit(onNotificationSubmit)}>
                <CardContent className="space-y-6">
                  <FormField
                    control={notificationForm.control}
                    name="rentReminders"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel>Rent Reminders</FormLabel>
                          <FormDescription className="text-sm text-muted-foreground">
                            Receive email notifications about upcoming rent payments.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={notificationForm.control}
                    name="leaseRenewals"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel>Lease Renewals</FormLabel>
                          <FormDescription className="text-sm text-muted-foreground">
                            Receive notifications when leases are approaching renewal dates.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={notificationForm.control}
                    name="maintenanceAlerts"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel>Maintenance Alerts</FormLabel>
                          <FormDescription className="text-sm text-muted-foreground">
                            Receive notifications about maintenance requests and updates.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={notificationForm.control}
                    name="paymentConfirmations"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel>Payment Confirmations</FormLabel>
                          <FormDescription className="text-sm text-muted-foreground">
                            Receive confirmations when payments are processed.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Alert className="mt-2 bg-blue-50">
                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                    <AlertDescription className="text-blue-700">
                      Your notification preferences are saved locally and will be used to personalize your experience.
                    </AlertDescription>
                  </Alert>
                </CardContent>
                <CardFooter className="flex justify-between border-t px-6 py-4">
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => notificationForm.reset(settings.notifications)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex items-center gap-2"
                    disabled={isLoading || !notificationForm.formState.isDirty}
                  >
                    <Save className="h-4 w-4" />
                    {isLoading ? "Saving..." : "Save Notification Settings"}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
        </TabsContent>
      </Tabs>
      <Toaster />
    </>
  );
}
