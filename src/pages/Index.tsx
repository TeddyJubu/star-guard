import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, QrCode, ArrowRight, Shield, TrendingUp, MessageSquare, CheckCircle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Star className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">ReviewGate</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm text-accent-foreground mb-6">
          <Shield className="h-3.5 w-3.5" />
          Protect your Google rating
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.1]">
          Route reviews.<br />
          <span className="text-primary">Protect your rating.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          One QR code on every receipt. Happy customers post on Google. Unhappy ones tell you privately. Simple.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/signup">
            <Button size="lg" className="text-base px-8 h-12">
              Start free trial <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">$20/mo per location • Cancel anytime</p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted/50 py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16">
            Three steps. Zero bad public reviews.
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: QrCode, title: "Scan", desc: "Customer scans the QR code on their receipt." },
              { icon: Star, title: "Rate", desc: "They tap 1–5 stars on a beautiful mobile page." },
              { icon: ArrowRight, title: "Route", desc: "4–5 stars → Google Reviews. 1–3 stars → private feedback to you." },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <step.icon className="h-7 w-7" />
                </div>
                <div className="text-sm font-medium text-primary mb-1">Step {i + 1}</div>
                <h3 className="font-display text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16">Why restaurants love it</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Protect your rating", desc: "Intercept negative reviews before they go public. Resolve issues privately." },
              { icon: TrendingUp, title: "Boost Google reviews", desc: "Happy customers are directed straight to your Google listing with one tap." },
              { icon: MessageSquare, title: "Actionable feedback", desc: "Read real customer complaints in your dashboard. Fix problems fast." },
            ].map((b, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{b.title}</h3>
                <p className="text-muted-foreground text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted/50 py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Simple pricing</h2>
          <p className="text-muted-foreground mb-12">No hidden fees. No contracts.</p>
          <div className="mx-auto max-w-sm rounded-2xl border-2 border-primary bg-card p-8">
            <div className="text-sm font-medium text-primary mb-2">Per location</div>
            <div className="font-display text-5xl font-bold mb-1">$20<span className="text-xl text-muted-foreground font-normal">/mo</span></div>
            <p className="text-muted-foreground text-sm mb-8">Everything included.</p>
            <ul className="text-left space-y-3 mb-8">
              {["Unlimited scans", "QR code generator", "Private feedback inbox", "Analytics dashboard", "Email notifications"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/signup">
              <Button className="w-full" size="lg">Get started</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ReviewGate. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
