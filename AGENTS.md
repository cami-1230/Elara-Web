<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Imported page (src/routes/index.tsx)
- The home page is an import of the owner's Figma Make site; its markup and interactions stay in `src/routes/index.tsx` (no extracted component files). Why: follow-up imports and repairs target the route file.
- `src/styles/site.css` holds the source site's retained Tailwind rules and is injected after the app stylesheet, so its base utilities (e.g. `.grid-cols-1`) beat responsive utilities the app's Tailwind generates. When adding a `sm:`/`md:`/`lg:` class that pairs with a base class defined in `site.css`, add that responsive rule to the "Restored" block at the end of `site.css` (copy it from `.site-import/captured.css`). Why: otherwise the breakpoint silently never applies.
- `.site-import/observations/ledger.json` records each control checked against the source at desktop, tablet and phone sizes. Why: reuse it when re-verifying after edits.
- Media the owner uploads for the page (Plano 3D views, the video) is stored as CDN assets with pointers in `src/assets/*.asset.json`; media captured by the importer stays in `public/site-assets/`. Why: uploads must not bloat the repository, and re-imports overwrite `public/site-assets/`.
- To re-import the source site, first put `src/routes/index.tsx` and `src/styles/site.css` back to the importer's generated output, then re-apply the interactions (state, data arrays, video, lightbox). Why: the importer refuses to overwrite edited files.
