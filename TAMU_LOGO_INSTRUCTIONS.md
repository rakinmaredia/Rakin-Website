# How to Add Texas A&M University Logo

## Official Logo Sources

1. **Texas A&M Marketing & Communications**
   - Visit: https://marcomm.tamu.edu/creative-platform/logos/logo-guidelines/
   - Download official logo files (PNG, SVG, or EPS formats)
   - Ensure you follow their brand guidelines

2. **TAMU Brand Center**
   - Check: https://www.tamu.edu/brand/
   - Access official brand assets and logo downloads

## Steps to Add Logo

### For Single-File HTML Version:
1. Download the TAMU logo (PNG format recommended, transparent background)
2. Save it as `tamu-logo.png` in the root directory (same folder as `index.html`)
3. In `index.html`, find the Education section (around line 1003)
4. Uncomment the image line and comment out the text badge:
   ```html
   <img src="tamu-logo.png" alt="Texas A&M University" class="education-logo-img" />
   <!-- <div class="education-logo">TAMU</div> -->
   ```

### For Next.js Version:
1. Download the TAMU logo (PNG format recommended, transparent background)
2. Save it as `tamu-logo.png` in `/site-next/public/` folder
3. In `site-next/components/Education.tsx`, find the logo section (around line 10)
4. Uncomment the image line and comment out the text badge:
   ```tsx
   <img src="/tamu-logo.png" alt="Texas A&M University" className="w-12 h-12 object-contain" />
   {/* <div className="w-12 h-12 bg-accent-light...">TAMU</div> */}
   ```

## Logo Requirements

- **Format**: PNG with transparent background (recommended) or SVG
- **Size**: At least 200x200px (will be scaled down to 48x48px)
- **Aspect Ratio**: Square or close to square works best
- **Color**: Works with both light and dark themes

## Alternative: Use Official Colors

If you can't get the logo, you can use TAMU's official colors:
- **Maroon**: #500000
- **White**: #FFFFFF

The current "TAMU" text badge uses your site's accent color, which works well as a placeholder.

## Important Notes

⚠️ **Copyright**: Make sure you have permission to use the TAMU logo. As a student/alumnus, you typically have permission for personal/academic use, but check the official guidelines.

✅ **Brand Guidelines**: Follow TAMU's brand guidelines when using their logo - don't modify colors, proportions, or add effects.

