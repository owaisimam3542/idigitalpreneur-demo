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

## Project rules
- Pictures are CDN pointers in `src/assets/*.asset.json`, read through `siteImage()` in `src/lib/site-images.ts`. Why: keeps binaries out of the repo and one lookup for all pages.
- Page copy lives in `src/lib/site-content.ts`; section components in `src/components/home/` only render it. Why: copy changes never touch layout code.
- Dark bands use the `ink` tokens and highlights the `sun` tokens from `src/styles.css`, never raw colors. Why: one palette source.
- Scroll-linked motion uses the CSS-only `reveal` / `scroll-progress` utilities in `src/styles.css`; JS helpers (count-up, tilt, active section) live in `src/components/home/interactive.tsx`. Why: content stays visible without JS and motion honours reduced-motion.
- No content that advances on a timer. Why: every change on the page is driven by the visitor.
