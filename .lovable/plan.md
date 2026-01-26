

## Plan: Add Product Images for All Phones

### Overview
Update the product images mapping to include real GSMArena CDN image URLs for all 20 phones in the Phones category. Currently, 14 phones are showing placeholder images instead of actual product photos.

### Current State
| Status | Count | Examples |
|--------|-------|----------|
| **Have Real Images** | 6 phones | Samsung Galaxy S25 Ultra, iPhone 16 Pro Max, iPhone 15 Pro, Samsung Galaxy S24 Ultra, etc. |
| **Missing Images (placeholder.svg)** | 14 phones | Xiaomi 15 Ultra, Vivo X200 Ultra, OnePlus 13, Google Pixel 9 Pro XL, etc. |

### Changes to Make

**File: `src/data/productImages.ts`**

Update the `phoneImages` object to add GSMArena CDN URLs for all phones currently using placeholders:

| Phone | New Image URL |
|-------|---------------|
| Xiaomi 15 Ultra | `https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15-ultra.jpg` |
| Vivo X200 Ultra | `https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-ultra.jpg` |
| OnePlus 13 | `https://fdn2.gsmarena.com/vv/bigpic/oneplus-13.jpg` |
| Google Pixel 9 Pro XL | `https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-xl.jpg` |
| Xiaomi 15 | `https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15.jpg` |
| Samsung Galaxy Z Fold 6 | `https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold6.jpg` |
| Google Pixel 9 Pro | `https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro.jpg` |
| OnePlus 12 | `https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg` |
| iPhone 16 Pro | `https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg` |
| Motorola Edge 50 Ultra | `https://fdn2.gsmarena.com/vv/bigpic/motorola-edge-50-ultra.jpg` |
| Google Pixel 9 | `https://fdn2.gsmarena.com/vv/bigpic/google-pixel9.jpg` |
| Samsung Galaxy Z Flip 6 | `https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip6.jpg` |
| iPhone 15 Pro Max | `https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg` |
| Nothing Phone (2a) | `https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-2a.jpg` |
| Samsung Galaxy A55 | `https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55.jpg` |

### Technical Implementation

**Before (example entry):**
```typescript
"Xiaomi 15 Ultra": {
  url: "",
  fallback: "/placeholder.svg",
},
```

**After (example entry):**
```typescript
"Xiaomi 15 Ultra": {
  url: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15-ultra.jpg",
  fallback: "/placeholder.svg",
},
```

### Files to Modify

| File | Changes |
|------|---------|
| `src/data/productImages.ts` | Update 15 phone entries with GSMArena CDN image URLs |

### Result
All 20 phones in the Phones category will display actual product images from GSMArena's CDN instead of placeholder graphics, providing a professional appearance matching the Versus.com style.

