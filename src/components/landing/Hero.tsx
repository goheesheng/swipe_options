import Link from "next/link";
import { ArrowRight, Zap, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui";
import { ROUTES } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-profit/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm mb-8">
            <Zap className="h-4 w-4 text-primary" />
            <span>Powered by Thetanuts Finance</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Trade Daily Options with{" "}
            <span className="text-primary">Maximum Leverage</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Up to 2000x leverage with zero liquidation risk. Simple, fast, and
            transparent options trading on Base.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href={ROUTES.TRADE}>
              <Button size="xl" className="w-full sm:w-auto">
                Start Trading
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-profit">
                2000x
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Max Leverage
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold">0.05%</div>
              <div className="text-sm text-muted-foreground mt-1">
                Min Premium
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold">8:00 UTC</div>
              <div className="text-sm text-muted-foreground mt-1">
                Daily Settlement
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-16">
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <Shield className="h-4 w-4 text-profit" />
            <span className="text-sm">No Liquidation Risk</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm">Instant Execution</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <Zap className="h-4 w-4 text-yellow-500" />
            <span className="text-sm">ETH & BTC Options</span>
          </div>
        </div>
      </div>
    </section>
  );
}
