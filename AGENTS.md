<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:ui-context-rules -->
# UI & Design System Rules

**CRITICAL: You MUST refer to the design specifications in `../context/ui-context.md` before building, styling, or modifying any UI components.**

### Implementation Guidelines:
1.  **Pixel-Perfect Consistency**: Adhere strictly to the dimensions (width, height, top/left positions) and border-radius tokens defined in `ui-context.md`.
2.  **Typography**: Exclusively use **Plus Jakarta Sans** with the specified weights and line-heights.
3.  **Color Palette**: Use the hex codes provided (e.g., `#141414` for main text/buttons, `#1D89C8` for blue accents) to maintain the "Coastal Cove" luxury aesthetic.
4.  **Component Mapping**: Use the named sections in the context file (Hero, Why, Signature, Access, Footer) as the structural blueprint for your frontend components.
5.  **Aesthetics First**: Ensure every UI element feels premium, interactive, and aligned with the high-end architectural style described.
<!-- END:ui-context-rules -->

