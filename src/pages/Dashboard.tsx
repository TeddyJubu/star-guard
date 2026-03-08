import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Star, Plus, QrCode, MessageSquare, TrendingUp, LogOut, ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { QRCodeSVG } from "qrcode.react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { format } from "date-fns";

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const [locations, setLocations] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newGoogleUrl, setNewGoogleUrl] = useState("");
  const [addingLocation, setAddingLocation] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedQrLocation, setSelectedQrLocation] = useState<any>(null);

  const fetchData = async () => {
    const [locRes, revRes] = await Promise.all([
      supabase.from("locations").select("*").order("created_at", { ascending: false }),
      supabase.from("reviews").select("*, locations(name)").order("created_at", { ascending: false }),
    ]);
    if (locRes.data) setLocations(locRes.data);
    if (revRes.data) setReviews(revRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newGoogleUrl.trim()) {
      toast.error("Name and Google Maps URL are required");
      return;
    }
    setAddingLocation(true);
    const { error } = await supabase.from("locations").insert({
      owner_id: user!.id,
      name: newName.trim(),
      address: newAddress.trim() || null,
      google_maps_url: newGoogleUrl.trim(),
    });
    setAddingLocation(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Location added!");
      setNewName("");
      setNewAddress("");
      setNewGoogleUrl("");
      setDialogOpen(false);
      fetchData();
    }
  };

  const handleDeleteLocation = async (id: string) => {
    const { error } = await supabase.from("locations").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Location deleted");
      fetchData();
    }
  };

  const privateReviews = reviews.filter((r) => r.is_private);
  const totalScans = reviews.length;
  const googleRedirects = reviews.filter((r) => !r.is_private).length;

  const starDistribution = [1, 2, 3, 4, 5].map((star) => ({
    star: `${star}★`,
    count: reviews.filter((r) => r.rating === star).length,
    fill: star >= 4 ? "hsl(var(--success))" : star >= 3 ? "hsl(var(--star))" : "hsl(var(--destructive))",
  }));

  const baseUrl = window.location.origin;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Star className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">ReviewGate</span>
          </div>
          <Button variant="ghost" size="sm" onClick={signOut}>
            <LogOut className="h-4 w-4 mr-2" /> Log out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-2" /> Add location</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-display">Add a location</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddLocation} className="space-y-4">
                <div className="space-y-2">
                  <Label>Restaurant name</Label>
                  <Input value={newName} onChange={(e) => setNewName(e.target.value)} required placeholder="Bella's Bistro" />
                </div>
                <div className="space-y-2">
                  <Label>Address (optional)</Label>
                  <Input value={newAddress} onChange={(e) => setNewAddress(e.target.value)} placeholder="123 Main St" />
                </div>
                <div className="space-y-2">
                  <Label>Google Maps review URL</Label>
                  <Input value={newGoogleUrl} onChange={(e) => setNewGoogleUrl(e.target.value)} required placeholder="https://search.google.com/local/writereview?placeid=..." />
                </div>
                <Button type="submit" className="w-full" disabled={addingLocation}>
                  {addingLocation ? "Adding..." : "Add location"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total scans</CardDescription>
              <CardTitle className="font-display text-3xl">{totalScans}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Google redirects</CardDescription>
              <CardTitle className="font-display text-3xl text-success">{googleRedirects}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Private feedback</CardDescription>
              <CardTitle className="font-display text-3xl text-primary">{privateReviews.length}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Tabs defaultValue="locations" className="space-y-6">
          <TabsList>
            <TabsTrigger value="locations"><QrCode className="h-4 w-4 mr-2" />Locations</TabsTrigger>
            <TabsTrigger value="feedback"><MessageSquare className="h-4 w-4 mr-2" />Feedback</TabsTrigger>
            <TabsTrigger value="analytics"><TrendingUp className="h-4 w-4 mr-2" />Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="locations">
            {locations.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <QrCode className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-display text-lg font-semibold mb-1">No locations yet</h3>
                  <p className="text-muted-foreground text-sm mb-4">Add your first restaurant location to get started.</p>
                  <Button onClick={() => setDialogOpen(true)}><Plus className="h-4 w-4 mr-2" /> Add location</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {locations.map((loc) => (
                  <Card key={loc.id}>
                    <CardContent className="flex items-center justify-between py-4">
                      <div>
                        <h3 className="font-display font-semibold">{loc.name}</h3>
                        {loc.address && <p className="text-sm text-muted-foreground">{loc.address}</p>}
                        <p className="text-xs text-muted-foreground mt-1 font-mono">{baseUrl}/r/{loc.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedQrLocation(loc)}>
                              <QrCode className="h-4 w-4 mr-2" /> QR Code
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-xs">
                            <DialogHeader>
                              <DialogTitle className="font-display text-center">{loc.name}</DialogTitle>
                            </DialogHeader>
                            <div className="flex flex-col items-center gap-4 py-4">
                              <QRCodeSVG value={`${baseUrl}/r/${loc.id}`} size={200} level="H" />
                              <p className="text-xs text-muted-foreground text-center">Print this on receipts, table tents, or menus.</p>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteLocation(loc.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="feedback">
            {privateReviews.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-display text-lg font-semibold mb-1">No private feedback yet</h3>
                  <p className="text-muted-foreground text-sm">When customers rate 1-3 stars, their feedback will appear here.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {privateReviews.map((rev) => (
                  <Card key={rev.id}>
                    <CardContent className="py-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className={`h-4 w-4 ${s <= rev.rating ? "text-star fill-star" : "text-star-empty"}`} />
                              ))}
                            </div>
                            <span className="text-sm font-medium">{(rev.locations as any)?.name}</span>
                          </div>
                          {rev.customer_name && <p className="text-sm text-muted-foreground mt-0.5">From: {rev.customer_name}</p>}
                        </div>
                        <span className="text-xs text-muted-foreground">{format(new Date(rev.created_at), "MMM d, yyyy")}</span>
                      </div>
                      <p className="text-sm">{rev.feedback_text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Star Distribution</CardTitle>
                <CardDescription>Breakdown of all ratings received</CardDescription>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No data yet. Ratings will appear here once customers start scanning.</p>
                ) : (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={starDistribution}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="star" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                          {starDistribution.map((entry, index) => (
                            <Cell key={index} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
