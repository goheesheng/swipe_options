import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui";
import { ROUTES } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-transparent to-profit/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-8">
            <Zap className="h-8 w-8 text-primary" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Start Trading?
          </h2>

          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Connect your wallet and start trading ETH and BTC options with up to
            2000x leverage. No sign-up required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={ROUTES.TRADE}>
              <Button size="xl">
                Launch App
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link
              href="https://docs.thetanuts.finance"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="xl">
                Read Documentation
              </Button>
            </Link>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Trading on Base Mainnet. Powered by Chainlink oracles.
          </p>
        </div>
      </div>
    </section>
  );
}
