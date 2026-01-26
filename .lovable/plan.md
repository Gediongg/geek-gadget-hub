
## Plan: Add Versus.com Phone Content to Phones Category

### Overview
Copy the content and product details from versus.com/en/phone to your Phones category page. This will add more comprehensive phone listings with detailed specifications (screen size, RAM, pixel density, battery) and a scoring system. The existing layout structure will be preserved - only the content/data will be updated.

### Content to Add from Versus.com

| Content Type | Details |
|--------------|---------|
| **Phone Listings** | 20+ phones with detailed specs and Versus-style scoring |
| **Quick Filter Tags** | Top 10, Samsung, Battery life, Foldable, 5G, Budget, etc. |
| **Detailed Specs** | Screen size, RAM, Pixel density, Battery capacity for each phone |
| **Versus Score** | Points-based scoring (0-100) for each device |
| **Brand Coverage** | Xiaomi, Samsung, Vivo, OnePlus, Google, Apple, etc. |

### Files to Modify

| File | Changes |
|------|---------|
| `src/pages/Phones.tsx` | Expand `phoneProducts` array with 20+ phones, add quick filter tags section, update hero content |
| `src/components/CategoryHero.tsx` | Add horizontal scrollable filter tags below search |
| `src/components/CategoryProductCard.tsx` | Add "Versus Score" display, update specs to show icon-style details (screen, RAM, PPI, battery) |
| `src/data/productImages.ts` | Add new phone entries for Xiaomi, Vivo, OnePlus, Google, Motorola, etc. |

### New Phone Data (from Versus.com)

The following phones will be added with full specifications:

| Rank | Phone | Score | Screen | RAM | PPI | Battery | Price |
|------|-------|-------|--------|-----|-----|---------|-------|
| 1 | Xiaomi 15 Ultra | 100 | 6.73" | 16GB | 522 ppi | 6000 mAh | $1,099 |
| 2 | Samsung Galaxy S25 Ultra | 99 | 6.9" | 12GB | 498 ppi | 5000 mAh | $1,299 |
| 3 | Vivo X200 Ultra | 99 | 6.82" | 16GB | 510 ppi | 6000 mAh | $1,199 |
| 4 | OnePlus 13 | 97 | 6.82" | 16GB | 510 ppi | 6000 mAh | $899 |
| 5 | Google Pixel 9 Pro XL | 96 | 6.8" | 16GB | 486 ppi | 5060 mAh | $1,099 |
| 6 | Samsung Galaxy S25+ | 95 | 6.7" | 12GB | 501 ppi | 4900 mAh | $999 |
| 7 | iPhone 16 Pro Max | 94 | 6.9" | 8GB | 460 ppi | 4685 mAh | $1,199 |
| 8 | Xiaomi 15 | 93 | 6.36" | 16GB | 522 ppi | 5400 mAh | $799 |
| 9 | Samsung Galaxy Z Fold 6 | 92 | 7.6" | 12GB | 374 ppi | 4400 mAh | $1,899 |
| 10 | Google Pixel 9 Pro | 91 | 6.3" | 16GB | 495 ppi | 4700 mAh | $999 |
| 11 | OnePlus 12 | 90 | 6.82" | 16GB | 510 ppi | 5400 mAh | $799 |
| 12 | iPhone 16 Pro | 89 | 6.3" | 8GB | 460 ppi | 3582 mAh | $999 |
| 13 | Samsung Galaxy S24 Ultra | 88 | 6.8" | 12GB | 505 ppi | 5000 mAh | $899 |
| 14 | Motorola Edge 50 Ultra | 87 | 6.7" | 16GB | 446 ppi | 4500 mAh | $799 |
| 15 | Google Pixel 9 | 86 | 6.3" | 12GB | 422 ppi | 4700 mAh | $799 |
| 16 | Samsung Galaxy Z Flip 6 | 85 | 6.7" | 12GB | 426 ppi | 4000 mAh | $1,099 |
| 17 | iPhone 15 Pro Max | 84 | 6.7" | 8GB | 460 ppi | 4422 mAh | $1,099 |
| 18 | iPhone 15 Pro | 83 | 6.1" | 8GB | 460 ppi | 3274 mAh | $899 |
| 19 | Nothing Phone (2a) | 82 | 6.7" | 12GB | 394 ppi | 5000 mAh | $349 |
| 20 | Samsung Galaxy A55 | 81 | 6.6" | 8GB | 403 ppi | 5000 mAh | $449 |

### Quick Filter Tags to Add

```text
Top 10 | Samsung | Apple | Battery Life | Budget | Biggest Screen | 
5G | Foldable | Best Camera | High Refresh Rate | Gaming | Flagship
```

### UI Changes

**CategoryProductCard.tsx Updates:**
- Add a prominent "Versus Score" badge (e.g., "97 points")
- Change specs display to icon-based format:
  - Screen icon + "6.82""
  - Memory icon + "16GB"
  - Pixel icon + "510 ppi"
  - Battery icon + "6000 mAh"

**CategoryHero.tsx Updates:**
- Add horizontal scrollable quick filter tags below the search bar
- Update stats to show "20+ Phones Reviewed"

**Phones.tsx Updates:**
- Replace `phoneProducts` array with expanded 20+ phone list
- Update featured product to Xiaomi 15 Ultra (top-rated)
- Add filter tags data

### Technical Details

**New Interface for Phone Specs:**
```typescript
interface PhoneSpecs {
  screenSize: string;      // e.g., "6.73""
  ram: string;             // e.g., "16GB"  
  pixelDensity: string;    // e.g., "522 ppi"
  battery: string;         // e.g., "6000 mAh"
}

interface PhoneProduct {
  title: string;
  versusScore: number;     // 0-100 points
  price: string;
  specs: PhoneSpecs;
  slug: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive";
}
```

**New ProductImages Entries:**
Add fallback placeholder images for new brands (Xiaomi, Vivo, OnePlus, Motorola, Nothing) in `productImages.ts`.

### Implementation Steps

1. **Update `src/data/productImages.ts`**
   - Add new phone entries for all 20 phones
   - Use placeholder fallbacks for phones without local images

2. **Update `src/components/CategoryProductCard.tsx`**
   - Add `versusScore` prop
   - Update specs rendering to show icon + value pairs
   - Add score badge display

3. **Update `src/components/CategoryHero.tsx`**
   - Add optional `filterTags` prop
   - Render horizontal scrollable tag list

4. **Update `src/pages/Phones.tsx`**
   - Replace phone data with 20+ phones from Versus
   - Add filter tags array
   - Update featured product
   - Pass new props to components

### Result
The Phones page will display comprehensive phone listings with Versus-style content: detailed specifications (screen, RAM, PPI, battery), point-based scores, and quick filter options - all while maintaining your existing visual layout and design patterns.
