import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Sparkles, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setIsSubscribed(true);
      toast.success("Successfully subscribed to our newsletter!");
      setEmail("");
    } else {
      toast.error("Please enter a valid email address");
    }
  };

  return (
    <section className="relative py-20 px-4 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10" />
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
          <Mail className="w-8 h-8 text-primary" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          Stay Ahead of the Tech Curve
        </h2>
        
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Get exclusive reviews, early access to deals, and expert insights delivered straight to your inbox every week.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {["Weekly Reviews", "Exclusive Deals", "Expert Insights"].map((feature) => (
            <div 
              key={feature}
              className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm rounded-full border border-border/50"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{feature}</span>
            </div>
          ))}
        </div>

        {/* Subscription Form */}
        {!isSubscribed ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 h-14 text-base bg-background border-border/50 focus:border-primary rounded-xl"
              />
            </div>
            <Button 
              type="submit" 
              size="lg"
              className="h-14 px-8 rounded-xl text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
            >
              Subscribe Now
            </Button>
          </form>
        ) : (
          <div className="flex items-center justify-center gap-3 p-6 bg-green-500/10 border border-green-500/20 rounded-2xl max-w-lg mx-auto">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <span className="text-green-600 dark:text-green-400 font-medium">
              You're subscribed! Check your inbox for confirmation.
            </span>
          </div>
        )}

        {/* Trust badges */}
        <p className="mt-6 text-sm text-muted-foreground">
          Join <span className="font-semibold text-foreground">50,000+</span> tech enthusiasts. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;
