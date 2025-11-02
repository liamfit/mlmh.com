# Font Setup Guide for Freight Sans

Unfortunately, **Adobe Fonts requires a Creative Cloud subscription** to embed fonts on websites. The `</>` icon only appears for subscribers.

Here are your options:

## Option 1: Use Google Fonts Alternative (Currently Active)

**Work Sans** is currently being used as a similar alternative. It's already set up and working.

If you want to try other similar fonts from Google Fonts:
- **Inter** - Clean and modern
- **DM Sans** - Similar character width
- **Manrope** - Rounded and friendly
- **Poppins** - Versatile and readable

To change the font:
1. Visit [Google Fonts](https://fonts.google.com)
2. Search for your preferred font
3. Copy the `@import` URL
4. Replace the `@import` line in `src/index.css`
5. Update the `font-family` in both `src/index.css` and `tailwind.config.js`

## Option 2: Purchase Freight Sans and Host Locally

If you purchase Freight Sans directly (e.g., from [MyFonts](https://www.myfonts.com/fonts/garagefonts/freight-sans/) or the font foundry):

1. **Get the font files** (usually `.woff2` and `.woff` formats for web)

2. **Place them in the fonts directory**:
   ```
   frontend/src/fonts/
   ├── FreightSans-Regular.woff2
   ├── FreightSans-Regular.woff
   ├── FreightSans-Bold.woff2
   └── FreightSans-Bold.woff
   ```

3. **Uncomment the @font-face declarations** in `src/index.css` and update the file names to match your files

4. **Update the font-family** in `src/index.css` and `tailwind.config.js` to prioritize 'Freight Sans'

## Option 3: Get Creative Cloud Subscription

If you need Freight Sans and use Adobe products, a Creative Cloud subscription ($20-50/month) includes:
- Full Adobe Fonts library access
- Web embedding capabilities
- Desktop font installation

Steps:
1. Subscribe to Creative Cloud
2. Go to fonts.adobe.com
3. Search for "Freight Sans"
4. Click the `</>` icon
5. Create a web project
6. Copy the link tag to `index.html`

## Current Setup

Currently using **Work Sans from Google Fonts** as a free alternative that has similar characteristics to Freight Sans.

