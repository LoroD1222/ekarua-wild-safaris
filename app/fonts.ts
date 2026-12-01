import localFont from 'next/font/local';

export const poppins = localFont({
  src: [
    { path: '../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2', weight: '400' },
    { path: '../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2', weight: '500' },
    { path: '../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2', weight: '600' },
    { path: '../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-poppins',
  display: 'swap',
  adjustFontFallback: false,
});
export const sigmar = localFont({
  src: '../node_modules/@fontsource/sigmar/files/sigmar-latin-400-normal.woff2',
  variable: '--font-sigmar', display: 'swap', adjustFontFallback: false,
});
export const sigmarOne = localFont({
  src: '../node_modules/@fontsource/sigmar-one/files/sigmar-one-latin-400-normal.woff2',
  variable: '--font-sigmar-one', display: 'swap', adjustFontFallback: false,
});
export const kaushan = localFont({
  src: '../node_modules/@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2',
  variable: '--font-kaushan', display: 'swap', adjustFontFallback: false,
});
