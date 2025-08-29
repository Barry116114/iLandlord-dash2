"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Info, BatteryMedium, Home, Droplets, Thermometer, Wifi, AlertCircle, Lightbulb, Zap } from "lucide-react";

export default function SmartBuildingPage() {
  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Smart Building</h1>
          <p className="text-muted-foreground mt-1">
            IoT sensor and smart building management
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 hover:bg-yellow-50">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5" /> Beta
          </Badge>
          <Button variant="outline" size="sm">
            <Wifi className="h-4 w-4 mr-2" />
            Scan for Devices
          </Button>
        </div>
      </div>

      <Alert className="mb-8 border-blue-200 bg-blue-50 text-blue-800">
        <Info className="h-4 w-4" />
        <AlertTitle>Development Preview</AlertTitle>
        <AlertDescription>
          This module is under development for IoT sensor and smart building integrations.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="overview" className="mb-8">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="devices">Devices</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
                <Wifi className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">
                  No devices connected yet
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Energy Usage</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">--</div>
                <p className="text-xs text-muted-foreground">
                  kWh this month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">
                  No active alerts
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Connected Properties</CardTitle>
                <Home className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">
                  No properties connected
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="devices">
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-3">
                <Wifi className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium">No devices found</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Connect your first IoT device or smart meter to start monitoring your properties.
              </p>
              <Button>
                <Wifi className="mr-2 h-4 w-4" />
                Add Device
              </Button>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="h-full flex-col border-none p-0 data-[state=active]:flex">
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-3">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium">Analytics coming soon</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Advanced analytics will be available once devices are connected to your properties.
              </p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="settings">
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Device Settings</h3>
              <p className="text-sm text-muted-foreground">
                Configure notification preferences and integration settings.
              </p>
              <div className="rounded-md bg-muted p-4 text-sm">
                No settings available until devices are connected.
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Energy Usage Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center">
            <Zap className="mr-2 h-5 w-5 text-primary" />
            Energy Usage
          </CardTitle>
          <CardDescription>
            Monitor power consumption across all properties
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-md">
            <p className="text-muted-foreground text-sm mb-2">Energy consumption chart</p>
            <div className="w-full h-[200px] bg-muted-foreground/10 rounded-md flex items-center justify-center">
              <p className="text-muted-foreground">Coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Occupancy Sensors */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center">
            <Home className="mr-2 h-5 w-5 text-primary" />
            Occupancy Sensors
          </CardTitle>
          <CardDescription>
            Real-time occupancy data from connected sensors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-md border p-4">
              <h4 className="font-medium mb-2">Living Spaces</h4>
              <div className="flex items-center text-muted-foreground">
                <div className="w-4 h-4 rounded-full bg-muted-foreground/20 mr-2" />
                <span className="text-sm">No data available</span>
              </div>
            </div>
            <div className="rounded-md border p-4">
              <h4 className="font-medium mb-2">Common Areas</h4>
              <div className="flex items-center text-muted-foreground">
                <div className="w-4 h-4 rounded-full bg-muted-foreground/20 mr-2" />
                <span className="text-sm">No data available</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Remote Control & Alerts */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center">
            <Lightbulb className="mr-2 h-5 w-5 text-primary" />
            Remote Control & Alerts
          </CardTitle>
          <CardDescription>
            Manage smart devices and receive automated alerts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-md border p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium">Thermostats</h4>
                <Thermometer className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-2">No devices connected</p>
              <Button variant="outline" size="sm" className="w-full">Connect</Button>
            </div>
            <div className="rounded-md border p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium">Lighting</h4>
                <Lightbulb className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-2">No devices connected</p>
              <Button variant="outline" size="sm" className="w-full">Connect</Button>
            </div>
            <div className="rounded-md border p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium">Water Sensors</h4>
                <Droplets className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-2">No devices connected</p>
              <Button variant="outline" size="sm" className="w-full">Connect</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* MPRN / Smart Meter Integration */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center">
            <BatteryMedium className="mr-2 h-5 w-5 text-primary" />
            MPRN / Smart Meter Integration
          </CardTitle>
          <CardDescription>
            Connect utility meters to automatically collect usage data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-md p-4">
            <div className="mb-4">
              <h4 className="font-medium mb-1">Available Properties</h4>
              <p className="text-sm text-muted-foreground">Select a property to add a smart meter</p>
            </div>
            <div className="rounded-md bg-muted p-4 text-sm text-muted-foreground mb-4">
              No properties with MPRN data found
            </div>
            <Button size="sm">Link Smart Meter</Button>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Maintenance */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center">
            <AlertCircle className="mr-2 h-5 w-5 text-primary" />
            Predictive Maintenance
          </CardTitle>
          <CardDescription>
            ML-powered recommendations for property maintenance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border p-4 bg-muted/30">
            <h4 className="font-medium mb-2">Coming Soon</h4>
            <p className="text-sm text-muted-foreground mb-4">This feature is under development. Future capabilities will include:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              <li>Early detection of potential maintenance issues</li>
              <li>Equipment efficiency monitoring</li>
              <li>Seasonal maintenance recommendations</li>
              <li>Cost-saving suggestions based on usage patterns</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
