<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Site architecture
- Keep the supplied standalone HTML site intact; apply only targeted patches because it is the authoritative design and content.
- Keep branding synchronized between the standalone HTML head and the TanStack entry head because the entry redirects visitors to the HTML site.
- Store every web image (current and future) as a real file under public/images and reference it by /images/... path, never CDN asset pointers, because the site is also deployed from GitHub to Netlify where Lovable CDN URLs do not resolve.
- Keep standalone motion input-neutral with Pointer Events, viewport-entry reveals and viewport-aware sticky stacking; render the liquid background in a fixed logical frame so device aspect ratio does not change its composition, and respect reduced-motion preferences rather than adding touch-only animation loops.
- Issue and redeem one-time account vouchers transactionally in the database; browser totals are previews only, so concurrent orders cannot reuse a discount.
- Keep freeform demo tags in a small standalone browser-safe script so the standalone site and its tests share parsing and deduplication rules.
- Store each optional demo price explanation with its corresponding order item so it remains attached to the proposal without a separate order field.
