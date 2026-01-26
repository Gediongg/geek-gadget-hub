import { Link } from "react-router-dom";
import { ArrowLeft, Smartphone, Cpu, Camera, Battery, Ruler, Monitor, Zap, Wifi, Check, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";
import Footer from "@/components/Footer";

interface CategoryScore {
  category: string;
  score: number;
  description: string;
  icon: React.ReactNode;
}

interface KeySpec {
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface SpecCategory {
  title: string;
  specs: { label: string; value: string }[];
}

interface VersusProductData {
  title: string;
  image: string;
  alt: string;
  versusScore: number;
  rank: string;
  price: string;
  releaseDate: string;
  categoryScores: CategoryScore[];
  keySpecs: KeySpec[];
  pros: string[];
  cons: string[];
  overview: string;
  specCategories: SpecCategory[];
}

interface VersusProductPageProps {
  data: VersusProductData;
}

const ScoreCircle = ({ score, size = "large" }: { score: number; size?: "large" | "small" }) => {
  const radius = size === "large" ? 45 : 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-500";
    if (score >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className={size === "large" ? "w-28 h-28" : "w-14 h-14"} viewBox={size === "large" ? "0 0 100 100" : "0 0 50 50"}>
        <circle
          className="text-muted stroke-current"
          strokeWidth={size === "large" ? 8 : 4}
          fill="transparent"
          r={radius}
          cx={size === "large" ? 50 : 25}
          cy={size === "large" ? 50 : 25}
        />
        <circle
          className={`${getScoreColor(score)} stroke-current transition-all duration-1000`}
          strokeWidth={size === "large" ? 8 : 4}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size === "large" ? 50 : 25}
          cy={size === "large" ? 50 : 25}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset,
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
          }}
        />
      </svg>
      <span className={`absolute ${size === "large" ? "text-3xl" : "text-sm"} font-bold text-foreground`}>
        {score}
      </span>
    </div>
  );
};

const CategoryScoreCard = ({ category, score, description, icon }: CategoryScore) => (
  <Card className="bg-card hover:bg-accent/50 transition-colors">
    <CardContent className="p-4">
      <div className="flex items-center gap-3">
        <div className="text-primary">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">{category}</span>
            <span className="text-lg font-bold text-primary">{score}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const KeySpecItem = ({ label, value, icon }: KeySpec) => (
  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
    <div className="text-primary">{icon}</div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-semibold text-foreground">{value}</p>
    </div>
  </div>
);

const SpecTable = ({ specs }: { specs: { label: string; value: string }[] }) => (
  <Table>
    <TableBody>
      {specs.map((spec, index) => (
        <TableRow key={index}>
          <TableCell className="font-medium text-muted-foreground w-1/2">{spec.label}</TableCell>
          <TableCell className="text-foreground">{spec.value}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const VersusProductPage = ({ data }: VersusProductPageProps) => {
  const [openSpecs, setOpenSpecs] = useState<string[]>([data.specCategories[0]?.title || ""]);

  const toggleSpec = (title: string) => {
    setOpenSpecs(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link to="/phones">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Phones
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-card to-background">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Product Image */}
            <div className="aspect-square bg-muted/30 rounded-2xl p-8 flex items-center justify-center">
              <img 
                src={data.image} 
                alt={data.alt}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Product Info */}
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                {data.rank}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {data.title}
              </h1>
              
              {/* Versus Score */}
              <div className="flex items-center gap-6 mb-6">
                <ScoreCircle score={data.versusScore} />
                <div>
                  <p className="text-sm text-muted-foreground">Versus Score</p>
                  <p className="text-2xl font-bold text-foreground">{data.versusScore} points</p>
                  <p className="text-sm text-muted-foreground">{data.rank}</p>
                </div>
              </div>

              {/* Price & Release */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-2xl font-bold text-primary">{data.price}</div>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{data.releaseDate}</span>
              </div>

              {/* Quick Pros */}
              <div className="space-y-2">
                {data.pros.slice(0, 3).map((pro, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{pro}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Scores */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-6">Category Scores</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {data.categoryScores.map((score, index) => (
              <CategoryScoreCard key={index} {...score} />
            ))}
          </div>
        </section>

        {/* Key Specifications */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-6">Key Specifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.keySpecs.map((spec, index) => (
              <KeySpecItem key={index} {...spec} />
            ))}
          </div>
        </section>

        {/* Overview */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground leading-relaxed">{data.overview}</p>
            </CardContent>
          </Card>
        </section>

        {/* Pros & Cons */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-6">Pros & Cons</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pros */}
            <Card className="border-green-500/20 bg-green-500/5">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 text-green-600 dark:text-green-400">
                  <Check className="w-5 h-5" />
                  Pros
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3">
                  {data.pros.map((pro, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground text-sm">{pro}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Cons */}
            <Card className="border-red-500/20 bg-red-500/5">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 text-red-600 dark:text-red-400">
                  <X className="w-5 h-5" />
                  Cons
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3">
                  {data.cons.map((con, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground text-sm">{con}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Full Specifications */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-6">Full Specifications</h2>
          <Card>
            <CardContent className="p-0">
              {data.specCategories.map((category, index) => (
                <Collapsible 
                  key={index} 
                  open={openSpecs.includes(category.title)}
                  onOpenChange={() => toggleSpec(category.title)}
                >
                  <CollapsibleTrigger className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors border-b border-border last:border-b-0">
                    <span className="font-semibold text-foreground">{category.title}</span>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${openSpecs.includes(category.title) ? 'rotate-180' : ''}`} />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-4 pb-4">
                      <SpecTable specs={category.specs} />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      <Footer />
    </article>
  );
};

export default VersusProductPage;
