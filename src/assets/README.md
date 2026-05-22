# Assets Folder

This folder contains all image assets for the NGOPIIN project.

## Image Files

- `NGOPIIN200ML.jpeg` - Aren Sugar 200 ML product image
- `kopi-botol-1l.jpeg` - Aren Sugar 1L product image
- `kopiin.jpeg` - Kopiin promotional image
- `cufkopiin.png` - Cup logo/branding
- `ngupiin.png` - Additional branding asset
- `opal.png` - Opal branding asset
- `FedoFoto_GSA.jpeg` - Photography/team image

## Usage

These source images are organized here for reference and development purposes. The images are served from the `public/images/` folder at runtime via the paths referenced in `constants.ts`.

## Adding New Images

1. Place the image file in both `src/assets/` and `public/images/`
2. Update the product references in `constants.ts` with the correct path: `/images/your-image.ext`
