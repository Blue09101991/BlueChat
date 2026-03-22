/** Logo / favicon (repository root `public/`, Vite publicDir). */
/** Optional raster mark (e.g. favicon); in-app header uses the vector `BrandMark` component. */
export const BRAND_LOGO_PNG = "/Bluebird.png";

/** Served from repository root `public/images/` (Vite publicDir). */
export const BRAND_HERO_IMAGE = "/images/769780.jpg";
/** Login / register side panel (change to any file in public/images/) */
export const BRAND_AUTH_IMAGE = "/images/2101772.jpg";

/** Optional alternates you can use in settings or by swapping BRAND_AUTH_IMAGE above. */
export const BRAND_IMAGE_ALT = {
  jewel: "/images/1872048.jpg",
  duo: "/images/2101783.jpg",
  group: "/images/2101680.jpg",
} as const;

/** Landing page secondary visuals (from your public/images library). */
export const LANDING_GALLERY = [
  "/images/1872048.jpg",
  "/images/2101783.jpg",
  "/images/2101863.jpg",
  "/images/2101723.jpg",
] as const;
