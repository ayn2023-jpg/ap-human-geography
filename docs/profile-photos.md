# Profile photos and layout — version 20

Unit 1 is named **Thinking Geographically** in the course registry and curriculum title. The cover renders all course cards from that registry with the same markup, dimensions, and question-count treatment. Question content, sources, and adaptive tiers are unchanged. The platform handbook has one floating launcher and a search field inside its dialog.

## Photo flow

Signed-in users can choose an 8 MB or smaller JPG, PNG, or WebP from their computer. The client checks format signatures, decodes the image, applies orientation, and previews a centered square crop with zoom. Saving prepares a 256×256 baseline JPEG; the original file, filename, and original resolution are not uploaded. Switching to a built-in avatar removes the custom-photo selection. Closing the editor discards an unsaved draft.

The profile API reads a bounded UTF-8 JSON stream and verifies the account and origin. It accepts only the prepared JPEG protocol, at most 96 KiB decoded. Header checks enforce one baseline frame/scan, expected dimensions and components, valid referenced quantization/Huffman tables, and a final EOI without trailing bytes. APP and comment metadata is stripped. Browser image decoding supplies the pixel-validation step; the Worker does not implement an entropy decoder. SVG, GIF, external URLs, and arbitrary object keys are not accepted.

R2 stores image files under random keys. D1 stores only the owning profile’s nullable `photo_key`; an index supports active-photo lookups. Profile writes use the authenticated user ID and compare-and-swap when changing photos. A conflicting save removes only its unreferenced upload. A failed reference check retains an uncertain object rather than risking deletion of a committed photo. Old-image cleanup is best effort and does not turn a committed save into an error.

Bootstrap and leaderboard responses expose a generated same-origin photo URL. Image requests require sign-in and an active D1 reference. Responses have a fixed JPEG type, `nosniff`, same-origin resource policy, a restrictive content policy, and private caching. Deleted or inactive URLs return JSON 404. Every photo display has an emoji fallback.

## Storage and verification

The existing D1 binding remains `DB`; the new R2 binding is `BUCKET`. Sites provisions hosted storage and applies the appended nullable-column and lookup-index migrations before publishing the Worker. Existing migration files and profile records are retained. Local preview migrations are separate from production.

`node scripts/verify-profile-photos.mjs` tests header validation, metadata removal, ownership-scoped writes, conflicts, and storage-failure outcomes. Add `--api` against the local dev preview to test actual D1/R2 persistence, account/leaderboard photo URLs, authentication, streamed body limits, compatibility, and removal. The fixture images are generated, non-personal color blocks.

References: [R2 Workers API](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/), [JPEG T.81 compressed data format](https://www.w3.org/Graphics/JPEG/itu-t81.pdf).
