/**
 * Adresa index.json s datovými balíčky. Publikuje ji workflow .github/workflows/publish-data.yml
 * na GitHub Pages (Settings → Pages → Source = GitHub Actions).
 */
export const PACK_INDEX_URL = "https://byte-guild.github.io/wmr-app/data/index.json";

/**
 * OAuth klient typu Web z Google Cloud projektu appky (Google Auth Platform → Clients).
 * Není tajný. Web ho používá přímo, Android jako webClientId; Android klient (balíček + SHA-1
 * podpisového klíče) musí v projektu existovat také. Návod: docs/google-sync-setup.md.
 */
export const GOOGLE_WEB_CLIENT_ID = "696041560340-bhne3g5h80jidcgmhio4uqfvjblvlt74.apps.googleusercontent.com";
