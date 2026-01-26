
## Plan: Add Versus.com-Style Content to Geek Gadget

### Overview
Add content inspired by Versus.com's comparison-focused tech platform to your existing site. This includes head-to-head product comparisons, comparison categories, new product listings, and a "How We Score" methodology section. The existing layout will remain unchanged - only content data will be updated/added.

### What Versus.com Offers (Content Types)
| Content Type | Description |
|--------------|-------------|
| **Product Comparisons (VS)** | Side-by-side showdowns (e.g., "iPhone 17 Pro Max vs Samsung Galaxy S25 Ultra") |
| **Comparison Categories** | 106+ categories like smartphones, GPUs, CPUs, cameras, audio |
| **New Products Feed** | Latest products added to the database |
| **Methodology** | "How we calculate the Versus score" transparency |
| **Category Stats** | 94,000+ products across categories |

### Changes to Make

#### 1. Create New Data File: `src/data/comparisons.ts`
Add product comparison data for VS-style content:
- 10-15 head-to-head comparisons (e.g., iPhone 17 Pro Max vs Galaxy S25 Ultra)
- Each comparison includes both products, winner, key differentiators, and comparison link
- Categories: Smartphones, Laptops, Tablets, Wearables, Gaming

#### 2. Update `src/components/HeroSection.tsx`
Replace existing content data with Versus-style content:

| Section | Current Content | New Content |
|---------|-----------------|-------------|
| **Featured Stories** | Generic tech news | Hot comparisons (e.g., "iPhone vs Galaxy", "MacBook vs Dell XPS") |
| **Trending Topics** | Best Laptops, Galaxy S25, etc. | Comparison categories with product counts (Smartphones: 94 products, Laptops: 67 products) |
| **Latest News** | CES 2026, M4 MacBook, etc. | New product additions + recent comparisons |
| **Editor's Picks** | MacBook Air, iPhone 15 Pro, etc. | Top-rated products with Versus-style scores (0-100) |
| **Quick Stats** | New Reviews, Products Tested | "94,000+ Products", "106 Categories", "1M+ Comparisons" |

#### 3. Update `src/components/LatestReviews.tsx`
Transform into "Popular Comparisons" section:
- Keep the same card layout
- Change content from single product reviews to comparison matchups
- Example: "iPhone 17 Pro Max vs Samsung Galaxy S25 Ultra" with winner badge

#### 4. Update `src/components/Sidebar.tsx`
Replace "Popular Reviews" with:
- **Hot Comparisons**: Top VS matchups with view counts
- **Top Categories**: Category links with product counts
- Keep the Subscribe section unchanged

#### 5. Create New Page: `src/pages/Compare.tsx`
A dedicated comparisons landing page featuring:
- Hero section with "Compare Any Tech Product"
- Category grid (Smartphones, Laptops, GPUs, etc.)
- Popular comparisons list
- Search/filter functionality placeholder

#### 6. Add Route for Compare Page
Update `src/App.tsx` to add `/compare` route

### Data Structure Examples

**Comparisons Data:**
```typescript
interface Comparison {
  slug: string;
  product1: { name: string; image: string; score: number; };
  product2: { name: string; image: string; score: number; };
  winner: "product1" | "product2" | "tie";
  category: string;
  keyDifference: string;
  viewCount: string;
}
```

**Category Data:**
```typescript
interface ComparisonCategory {
  name: string;
  slug: string;
  productCount: number;
  icon: LucideIcon;
  topComparison: string;
}
```

### Content Updates Summary

| Component | Changes |
|-----------|---------|
| `HeroSection.tsx` | Update `featuredStories`, `trendingTopics`, `latestNews`, `editorsPicks` arrays with comparison-focused content |
| `LatestReviews.tsx` | Change reviews array to comparisons with VS format |
| `Sidebar.tsx` | Replace `popularReviews` with hot comparisons + categories |
| New `comparisons.ts` | Create data file with 15+ product comparisons |
| New `Compare.tsx` | Create dedicated comparisons page |
| `App.tsx` | Add `/compare` route |

### Technical Details

**Files to Create:**
- `src/data/comparisons.ts` - Comparison data and utility functions
- `src/pages/Compare.tsx` - Dedicated comparisons page

**Files to Modify:**
- `src/components/HeroSection.tsx` - Update content arrays
- `src/components/LatestReviews.tsx` - Transform to comparisons
- `src/components/Sidebar.tsx` - Update sidebar content
- `src/App.tsx` - Add new route

**No Layout Changes:**
- All existing component structures remain intact
- Only data/content within components will be updated
- Styling and responsive behavior unchanged
