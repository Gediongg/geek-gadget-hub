

## Plan: Update Samsung Galaxy S25 Ultra Review with Versus.com Content

### Overview
Transform the Samsung Galaxy S25 Ultra review page into a comprehensive Versus.com-style product page with detailed specifications, category scores, full specs table, and rich product information.

### Content to Add from Versus.com

| Section | Details |
|---------|---------|
| **Overall Score** | 99 points with rank #2 in Best Phones |
| **Design Scores** | Individual category scores (Display, Performance, Camera, etc.) |
| **Key Specs Grid** | Screen size, RAM, Weight, Resolution, Battery, etc. |
| **Full Specifications** | Complete spec list with 100+ data points |
| **Pros & Cons** | Highlighted advantages and drawbacks |
| **Quick Summary** | Product highlights and positioning |

### Detailed Specifications to Include

**Display**
- 6.9 inch Dynamic AMOLED 2X
- 3120 x 1440 pixels (QHD+)
- 498 ppi pixel density
- 120Hz refresh rate
- HDR10+ support
- 2600 nits peak brightness
- Gorilla Glass Armor 2

**Performance**
- Qualcomm Snapdragon 8 Elite
- 12GB RAM
- 256GB/512GB/1TB storage
- 3nm process technology

**Camera System**
- 200MP main (f/1.7, OIS)
- 50MP telephoto (5x optical)
- 10MP telephoto (3x optical)
- 12MP ultrawide
- 12MP front camera
- 8K video recording

**Battery**
- 5000 mAh
- 45W wired charging
- 25W wireless charging
- Reverse wireless charging

**Design & Build**
- 162.8 x 77.6 x 8.2 mm
- 218g weight
- Titanium frame
- IP68 water resistance
- S Pen included

**Connectivity**
- 5G (Sub-6GHz + mmWave)
- Wi-Fi 7
- Bluetooth 5.4
- UWB
- NFC

### New Page Layout

**Header Section**
- Product image
- Title: "Samsung Galaxy S25 Ultra"
- Versus Score badge: 99 points
- Rank: #2 in Best Phones
- Price: $1,299

**Score Breakdown Section**
| Category | Score | Description |
|----------|-------|-------------|
| Design | 92 | Premium titanium build |
| Display | 97 | Best-in-class AMOLED |
| Performance | 98 | Snapdragon 8 Elite |
| Camera | 96 | 200MP system |
| Battery | 88 | 5000mAh + 45W |
| Features | 95 | S Pen, Galaxy AI |

**Key Specs Grid**
- 4-column responsive grid
- Icon + value format
- Screen, RAM, Storage, Battery, Weight, Resolution, PPI, Refresh Rate

**Pros & Cons Section**
Pros:
- Best-in-class S Pen integration
- 200MP camera with 5x optical zoom
- Titanium frame design
- 7 years of software updates
- Galaxy AI features

Cons:
- No charger in box
- Expensive at $1,299
- Large and heavy (218g)
- Same battery size as S24 Ultra

**Full Specifications Table**
Organized by category:
- General
- Display
- Processor & Memory
- Camera
- Battery & Charging
- Connectivity
- Design & Durability
- Audio
- Software

### Files to Modify

| File | Changes |
|------|---------|
| `src/pages/ReviewPage.tsx` | Complete overhaul of `samsung-galaxy-s25-ultra-review` entry with Versus-style content, score sections, specs grid, and full specifications table |

### Technical Implementation

**Before:**
```typescript
"samsung-galaxy-s25-ultra-review": {
  title: "Samsung Galaxy S25 Ultra Review",
  image: galaxyS25Ultra,
  alt: "Samsung Galaxy S25 Ultra smartphone",
  content: `<h2>Revolutionary Design</h2>...`
}
```

**After:**
```typescript
"samsung-galaxy-s25-ultra-review": {
  title: "Samsung Galaxy S25 Ultra",
  image: galaxyS25Ultra,
  alt: "Samsung Galaxy S25 Ultra smartphone",
  content: `
    <!-- Versus Score Header -->
    <div class="flex items-center gap-4 mb-8 p-6 bg-primary/5 rounded-xl">
      <div class="text-center">
        <div class="text-5xl font-bold text-primary">99</div>
        <div class="text-sm text-muted-foreground">points</div>
      </div>
      <div>
        <div class="text-lg font-semibold">#2 Best Phone</div>
        <div class="text-sm text-muted-foreground">Samsung Galaxy S25 Ultra</div>
      </div>
    </div>

    <!-- Score Breakdown Grid -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      <!-- Score cards for each category -->
    </div>

    <!-- Key Specs Grid -->
    <h2>Key Specifications</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <!-- Spec items with icons -->
    </div>

    <!-- Pros & Cons -->
    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <!-- Pros list -->
      <!-- Cons list -->
    </div>

    <!-- Full Specifications -->
    <h2>Full Specifications</h2>
    <!-- Organized spec tables -->
  `
}
```

### Content Sections in Detail

**1. Hero Score Section**
- Large Versus score (99 points)
- Rank badge (#2 Best Phone)
- Quick price reference ($1,299)

**2. Category Score Cards (6 cards)**
- Design: 92/100
- Display: 97/100
- Performance: 98/100
- Camera: 96/100
- Battery: 88/100
- Features: 95/100

**3. Key Specs Grid (8 items)**
- Screen: 6.9" AMOLED
- RAM: 12GB
- Storage: Up to 1TB
- Battery: 5000 mAh
- Weight: 218g
- Resolution: 3120x1440
- PPI: 498
- Refresh: 120Hz

**4. Overview Text**
Brief product positioning and key highlights

**5. Pros & Cons Lists**
5 pros, 4 cons with styled lists

**6. Full Specifications (8 categories)**
- General Info
- Display
- Processor & Memory
- Camera System
- Battery & Charging
- Connectivity
- Design & Build
- Software

### Result
The Samsung Galaxy S25 Ultra review page will transform from a basic HTML article into a comprehensive Versus.com-style product page with detailed specifications, visual score breakdowns, and organized spec tables - matching the data-rich presentation style of Versus.com.

