import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star, ExternalLink, CheckCircle, MapPin } from "lucide-react";
import { toast } from "sonner";

const ReviewFlow = () => {
  const { locationId } = useParams<{ locationId: string }>();
  const [location, setLocation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchLocation = async () => {
      if (!locationId) return;
      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .eq("id", locationId)
        .single();
      if (!error && data) setLocation(data);
      setLoading(false);
    };
    fetchLocation();
  }, [locationId]);

  const handleRatingSubmit = async (selectedRating: number) => {
    setRating(selectedRating);
    const isPrivate = selectedRating <= 3;

    if (!isPrivate) {
      // For 4-5 stars, immediately record and show Google redirect
      await supabase.from("reviews").insert({
        location_id: locationId,
        rating: selectedRating,
        is_private: false,
      });
      setSubmitted(true);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) {
      toast.error("Please share your feedback");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      location_id: locationId,
      rating,
      feedback_text: feedbackText.trim(),
      customer_name: customerName.trim() || null,
      is_private: true,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
    } else {
      setSubmitted(true);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!location) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold mb-2">Location not found</h1>
          <p className="text-muted-foreground">This review link may be invalid.</p>
        </div>
      </div>
    );
  }

  // Thank you state after submitting private feedback
  if (submitted && rating <= 3) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-center max-w-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
          <h1 className="font-display text-2xl font-bold mb-2">Thank you!</h1>
          <p className="text-muted-foreground">
            Your feedback has been sent directly to the management team at {location.name}. We appreciate you letting us know.
          </p>
        </div>
      </div>
    );
  }

  // Google redirect state (4-5 stars)
  if (submitted && rating >= 4) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-center max-w-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-star/10">
            <Star className="h-8 w-8 text-star fill-star" />
          </div>
          <h1 className="font-display text-2xl font-bold mb-2">We're glad you enjoyed it!</h1>
          <p className="text-muted-foreground mb-6">
            Would you mind sharing your experience on Google? It really helps {location.name}!
          </p>
          <a href={location.google_maps_url} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="w-full text-base h-12">
              Post on Google Maps <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-sm">
        {/* Restaurant branding */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MapPin className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-bold">{location.name}</h1>
          {location.address && <p className="text-sm text-muted-foreground mt-1">{location.address}</p>}
        </div>

        {/* Star rating selector */}
        {rating === 0 && (
          <div className="text-center">
            <p className="text-lg font-medium mb-6">How was your experience?</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  onClick={() => handleRatingSubmit(star)}
                  className="p-1 transition-transform hover:scale-110 active:scale-95"
                >
                  <Star
                    className={`h-12 w-12 transition-colors ${
                      star <= (hoveredStar || rating)
                        ? "text-star fill-star"
                        : "text-star-empty"
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">Tap a star to rate</p>
          </div>
        )}

        {/* Private feedback form (1-3 stars) */}
        {rating >= 1 && rating <= 3 && !submitted && (
          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div className="text-center mb-4">
              <p className="text-lg font-medium">We're sorry to hear that.</p>
              <p className="text-sm text-muted-foreground">Tell us what went wrong — this goes directly to management.</p>
            </div>
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-6 w-6 ${star <= rating ? "text-star fill-star" : "text-star-empty"}`}
                />
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Name (optional)</Label>
              <Input id="name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="feedback">What happened?</Label>
              <Textarea
                id="feedback"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Tell us about your experience..."
                rows={4}
                required
                maxLength={1000}
              />
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              {submitting ? "Sending..." : "Send feedback privately"}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              🔒 This feedback is private and won't be posted publicly.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default ReviewFlow;
