# DOCSMITH
## Brand Identity & Design Implementation Guidelines

**Document type:** Internal Brand & Design System Standard  
**Applies to:** All developers, coding agents, designers, and contributors  
**Status:** Authoritative implementation guideline  
**Brand direction:** Rich cobalt · Dark editorial · Minimal · Human · Precise

---

# 1. Introduction

Docsmith needs a recognisable visual identity that communicates what the product stands for: helping product teams keep their documentation and engineering work aligned with decisions made during meetings.

The brand should feel thoughtful, confident, modern, and dependable.

It should not look like another generic AI-powered SaaS product. Its identity should be distinctive without being unnecessarily decorative, and sophisticated without becoming inaccessible.

Every visual and implementation decision should reinforce three things:

1. **Clarity:** Information should be easy to understand and navigate.
2. **Confidence:** The interface should feel deliberate, reliable, and well considered.
3. **Human involvement:** Docsmith assists teams by proposing changes. People remain responsible for reviewing and approving them.

This document establishes the rules governing Docsmith's visual identity, design language, typography, colours, interface patterns, illustrations, motion, and implementation.

These guidelines are intended to be followed consistently across the entire product.

## 1.1 Scope of the Brand Identity

Docsmith's brand identity is not exclusive to its marketing website. It governs the visual design and user experience of the entire Docsmith product.

Every user-facing surface, including the marketing website, application, dashboard, authentication, onboarding, documentation workflows, review interfaces, settings, and integrations, must follow the same underlying brand identity.

The implementation may adapt to the functional requirements of each context, but it must not introduce an unrelated visual language.

**The website and the application should feel like two parts of the same product.**

Coding agents must therefore treat these guidelines as product-wide design rules, not merely marketing website styling recommendations.

# 2. Brand personality

## 2.1 Core characteristics

Docsmith's visual identity is built around the following characteristics.

### Confident

The interface should feel established and intentional.

Use strong typography, clear hierarchy, restrained colour, and deliberate spacing. Avoid unnecessary visual effects that make the product feel experimental or immature.

### Thoughtful

Docsmith deals with decisions, requirements, documentation, and engineering work. Its interface should reflect that level of consideration.

Information should be organised logically. Visual elements should communicate something meaningful rather than simply fill space.

### Modern

The product should feel current without relying on short-lived design trends.

Use contemporary typography, clean layouts, subtle transitions, refined borders, and carefully selected colours.

### Human

Docsmith is designed around teams and collaboration.

Where appropriate, use human details such as profile avatars, collaborator indicators, and clear review states. Avoid making the product feel like an autonomous AI system operating without human involvement.

### Minimal

Every element should have a purpose.

Do not introduce additional sections, cards, gradients, icons, borders, or decorative elements unless they improve the experience.

Minimalism does not mean removing useful information. It means presenting the necessary information without unnecessary visual noise.

## 2.2 What Docsmith should not look like

The following visual directions should be avoided:

- Generic AI SaaS templates.
- Excessive purple or blue gradients.
- Neon effects and glowing borders.
- Glassmorphism used indiscriminately.
- Overly rounded cards and buttons everywhere.
- Excessive use of shadows.
- Unnecessary floating elements.
- Random decorative icons.
- Dense interfaces without a clear hierarchy.
- Excessive use of badges and labels.
- Interfaces that look like generic AI chat applications.
- Unnecessary animations and attention-grabbing effects.

The objective is not to make every screen visually impressive in isolation. The objective is to create a coherent product experience.

# 3. Logo and brand assets

## 3.1 Primary logo

The approved primary logo is the existing horizontal Docsmith lockup.

**Asset:**

`/docsmith-horizontal-lockup-offwhite.png`

This is an established brand asset and must be treated as final.

### Strict rules

Coding agents must not:

- Redesign the logo.
- Recreate it using text or CSS.
- Change its colours.
- Alter its proportions.
- Modify its geometry.
- Apply filters or visual effects to it.
- Add gradients to it.
- Replace it with an alternative interpretation.
- Crop or distort it.

Use the existing asset through Next.js Image or another appropriate image-rendering method.

Preserve its aspect ratio.

```tsx
<Image
  src="/docsmith-horizontal-lockup-offwhite.png"
  alt="Docsmith"
  width={150}
  height={150}
/>
```

The dimensions above are an existing implementation example, not a requirement that every placement must use the same rendered size.

## 3.2 Logo placement

The logo should be positioned deliberately and given sufficient breathing room.

Preferred placements include:

- Top-left of the marketing website.
- Top-left of authentication and onboarding pages.
- Appropriate application navigation areas.
- Product documentation and official brand materials.

Do not place the logo inside unnecessary decorative containers.

The existing off-white logo should be used against backgrounds that provide sufficient contrast.

If a different logo variation is ever required, it must be explicitly approved. Coding agents must not create one independently.

# 4. Colour system

Colour is one of the most important parts of Docsmith's identity.

The chosen direction is **rich cobalt blue**.

It should communicate confidence and precision while remaining distinctive and controlled.

Blue is the primary brand colour. It should not be replaced with teal, purple, or another colour because an individual implementation happens to look attractive.

## 4.1 Primary brand palette

| Token | Hex value | Intended use |
|---|---|---|
| Brand | `#2457C5` | Primary brand colour, important actions |
| Brand hover | `#173F91` | Hover and deeper interactive states |
| Brand accent | `#477CF0` | Editorial highlights and secondary accents |
| Brand light | `#A9C1FF` | Light accents on dark backgrounds |
| Brand subtle | `#EAF0FF` | Subtle brand surfaces |
| Brand tint | `#F5F7FF` | Light brand-tinted backgrounds |

### Colour roles

**`#2457C5` — Primary cobalt**

This is the main brand colour.

Use it for primary buttons, selected states, important interactive elements, and other places where the brand needs to be immediately recognisable.

**`#173F91` — Deep cobalt**

Use it for hover states, darker brand treatments, and situations where a stronger blue is needed.

**`#477CF0` — Accent blue**

This is the brighter expression of the brand.

It is particularly useful for:
- Headline emphasis.
- Small highlights.
- Active indicators.
- Subtle visual emphasis.
- Decorative elements that support the main content.

**`#A9C1FF` — Light blue**

Use sparingly on dark backgrounds where a lighter blue is required for contrast.

It can also be used for restrained secondary accents.

## 4.2 Dark interface palette

The marketing website currently uses a dark editorial visual direction.

These values are established by the homepage implementation.

| Element | Colour |
|---|---|
| Main background | `#0D0D0D` |
| Primary text | `#FFFFFF` |
| Muted text | `#8A8A8A` |
| Secondary muted text | `#6F6F6F` |
| Card gradient start | `#1C1C1C` |
| Card gradient end | `#121212` |
| Subtle border | `rgba(255,255,255,0.09)` |
| Dark outline | `#161616` |

### Dark interface rules

The background should remain close to black rather than shifting into an obvious blue-tinted background.

Cards should be distinguishable from the background through subtle surface differences and borders.

Avoid making every surface glow.

White should remain the primary text colour. Muted greys should establish secondary information without compromising readability.

Cobalt should be used as an accent rather than covering large portions of the interface.

## 4.3 Light interface palette

The light-surface tokens below are the established direction in the current global stylesheet proposal.

| Token | Colour |
|---|---|
| Background | `#FFFFFF` |
| Foreground | `#101828` |
| Muted foreground | `#475467` |
| Quiet foreground | `#667085` |
| Surface | `#F7F8FA` |
| Raised surface | `#FFFFFF` |
| Surface brand | `#F5F7FF` |
| Border | `#E4E7EC` |
| Strong border | `#D0D5DD` |

Light surfaces should feel clean and restrained.

Use white as the primary surface, subtle grey for secondary backgrounds, and cobalt for emphasis.

Do not introduce unnecessary gradients or coloured surfaces just to make the interface look more visually interesting.

## 4.4 Semantic colours

Brand colour and semantic colour serve different purposes.

Do not use cobalt to represent every status.

The following semantic direction should be maintained:

| Meaning | Colour direction |
|---|---|
| Success / approved | Green |
| Warning / needs attention | Amber |
| Error / failed | Red |
| Informational / active | Cobalt |
| Neutral / pending | Grey |

The current light-theme implementation includes:

- Success: `#16845B`
- Success surface: `#ECFDF3`
- Success border: `#ABEF C6` (intended value: `#AB EFC6`, use the valid hex `#ABEFC6`)
- Warning: `#B7791F`
- Error: `#D14343`

Semantic colours must be used consistently.

For example, an approved change should have a success indicator. A proposed change awaiting approval should not be presented as successful or approved.

## 4.5 Colour usage restrictions

Coding agents must not:

- Introduce a new primary brand colour.
- Replace cobalt with teal.
- Use purple as an alternative primary accent.
- Apply large blue gradients indiscriminately.
- Use bright blue for every label or icon.
- Make all buttons cobalt.
- Use semantic green to represent brand identity.
- Add decorative colour without a clear purpose.

When a new colour is genuinely necessary, use the existing palette or propose a semantic extension rather than silently inventing one.

# 5. Typography

Typography is a defining part of Docsmith's identity.

The current direction combines a refined editorial display typeface with a clean sans-serif interface typeface.

## 5.1 Primary sans-serif: Inter

**Typeface:** Inter

Inter is the primary interface and body typeface.

Use it for:

- Body text.
- Navigation.
- Buttons.
- Form labels.
- Input fields.
- Dashboard content.
- Tables.
- Metadata.
- Supporting descriptions.
- General interface components.

The homepage currently loads Inter through `next/font/google`.

```tsx
import { Inter } from "next/font/google";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
});
```

The global stylesheet also specifies Inter as the primary body font.

Maintain consistency across the application.

Do not introduce another general-purpose sans-serif without an explicit design-system decision.

## 5.2 Editorial display typeface: Instrument Serif

**Typeface:** Instrument Serif

Instrument Serif is used for prominent editorial headings.

Its purpose is to give Docsmith a distinctive personality and prevent the website from looking like a generic software landing page.

Use it for:

- Homepage hero headlines.
- Major marketing page headings.
- Selected editorial statements.
- Important standalone headings where an editorial treatment is appropriate.

Example:

```tsx
import { Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
```

Example usage:

```tsx
<h1 className={`${serif.className} text-6xl font-normal`}>
  Docs that keep up with{" "}
  <em className="text-[#477CF0]">
    every decision.
  </em>
</h1>
```

### Instrument Serif restrictions

Do not use Instrument Serif for:

- Body copy.
- Navigation.
- Buttons.
- Form controls.
- Tables.
- Dense dashboard interfaces.
- Small metadata.
- Technical information.

Do not use it everywhere simply because it looks attractive.

Its effectiveness comes from selective use.

## 5.3 Monospace typography

Use a monospace typeface for technical information where appropriate.

Examples include:

- File names.
- Code snippets.
- API references.
- Issue identifiers.
- Technical diffs.
- Structured technical metadata.

The current homepage illustration uses:

```tsx
const MONO =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
```

Maintain a similar approach for technical UI elements.

## 5.4 Typography hierarchy

Typography should establish a clear hierarchy.

A typical marketing page should distinguish:

1. Primary headline.
2. Supporting description.
3. Section heading.
4. Body copy.
5. Labels and metadata.

Use font size, weight, line height, letter spacing, and spacing to establish hierarchy.

Do not rely on colour alone.

Avoid excessively small supporting text, especially when the text explains the product's main value proposition.

Headlines should be expressive, but body text must remain easy to read.

# 6. Layout and visual composition

## 6.1 General philosophy

Docsmith favours deliberate layouts over rigid, repetitive component arrangements.

The homepage is a good reference for the brand's preferred approach:

- Dark background.
- Generous negative space.
- Strong editorial headline.
- Muted supporting copy.
- Restrained cobalt emphasis.
- A distinctive visual illustration.
- Minimal navigation.
- Clear primary action.

New pages should inherit the same visual language without necessarily copying the same layout.

Consistency does not mean every page must look identical.

## 6.2 Spacing

Use spacing to establish relationships between elements.

Related elements should be grouped together. Unrelated sections should have sufficient separation.

Avoid:

- Crowded content.
- Arbitrary spacing values.
- Excessive empty space without purpose.
- Inconsistent padding between similar components.
- Unnecessarily large gaps between a heading and its supporting content.

Use Tailwind's spacing scale where possible.

Custom spacing values are acceptable when they serve a clear visual purpose.

## 6.3 Containers

Content should have intentional width constraints.

Avoid allowing long text to span the entire viewport.

Use appropriate maximum widths for:

- Marketing content.
- Forms.
- Dashboard sections.
- Documentation.
- Tables.
- Dialogs.

Maintain responsive behaviour rather than relying on fixed desktop dimensions.

## 6.4 Borders and surfaces

Borders should be subtle.

Prefer thin, low-contrast borders over thick outlines.

Use surface contrast to establish hierarchy.

Cards should only be introduced when they meaningfully group information.

Do not wrap every section, heading, or paragraph in a card.

# 7. Buttons and interactive elements

Buttons should feel refined, purposeful, and consistent.

## 7.1 Primary buttons

Primary actions should use cobalt.

Recommended default:

- Background: `#2457C5`
- Hover: `#173F91`
- Text: white
- Focus outline: cobalt accent
- Transition: subtle colour transition

Example:

```tsx
<button
  className="
    rounded-xl
    bg-[#2457C5]
    px-5 py-3
    font-medium
    text-white
    transition-colors
    hover:bg-[#173F91]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#477CF0]
  "
>
  Continue
</button>
```

## 7.2 Secondary buttons

Secondary buttons should use neutral surfaces.

On dark backgrounds, prefer:

- Dark grey surfaces.
- Subtle borders.
- White or muted text.
- Restrained hover changes.

On light backgrounds, prefer:

- White or light grey surfaces.
- Subtle neutral borders.
- Dark text.

## 7.3 Button restrictions

Do not:

- Make every button cobalt.
- Add unnecessary glow effects.
- Add shimmer animations.
- Add neon outlines.
- Use excessive gradients.
- Change button behaviour while modifying appearance.
- Ignore disabled, loading, or inactive states.

Buttons must retain clear interactive states.

# 8. Forms and input components

Forms should feel like an integrated part of the product, not an unrelated third-party interface.

Use consistent:

- Labels.
- Input heights.
- Border treatments.
- Focus states.
- Error messages.
- Helper text.
- Spacing.
- Typography.

Focus states should use a restrained cobalt treatment.

Error states should use semantic red.

Disabled states should remain visibly disabled without becoming unreadable.

## 8.1 Early-access page reference

The `/early-access` page establishes the following direction:

- Dark charcoal background.
- Existing off-white Docsmith logo.
- Subtle cobalt atmospheric glow.
- Instrument Serif heading.
- Muted supporting copy.
- Minimal navigation.
- Tally form as the primary focus.
- No unnecessary surrounding dashboard-style card.

The page should remain simple.

Do not introduce extra sections or decorative components unless there is a genuine product or user-experience reason.

The Tally integration must continue working. Changes to visual presentation must not break the form ID, embed behaviour, or existing form submission flow.

# 9. Illustrations and visual storytelling

Illustrations are an important part of Docsmith's visual identity.

The homepage's meeting-decision-to-document-and-task illustration is an established reference.

It communicates the product's workflow without requiring the visitor to read a lengthy explanation.

## 9.1 Illustration style

Prefer:

- Dark, restrained surfaces.
- Thin borders.
- Carefully controlled contrast.
- Clear information hierarchy.
- Subtle cobalt accents.
- Meaningful labels.
- Simple geometric shapes.
- Small human details where appropriate.

Illustrations should look like believable representations of the product.

They should not look like generic stock illustrations or random collections of floating UI cards.

## 9.2 Product accuracy

Illustrations must accurately represent how Docsmith works.

The product:

1. Receives meeting context and decisions.
2. Identifies relevant documentation and engineering work.
3. Produces proposed documentation changes and engineering tasks.
4. Presents those proposals for human review and approval.

Do not depict Docsmith as automatically approving or executing changes without human involvement.

For example:

- Use "Proposed" when an update has been generated.
- Use "Awaiting review" when approval is pending.
- Use "Approved" only when the team has actually approved it.
- Use "Rejected" only when a proposal has been rejected.

A visual should never communicate a product capability that does not exist.

## 9.3 Avatars and people

Small human details can make illustrations feel more alive.

For example, the homepage meeting-decision card uses three overlapping profile portraits.

This is an appropriate treatment for representing collaborators.

When using avatars:

- Use consistent circular crops.
- Keep avatar sizes consistent.
- Use subtle outlines where needed.
- Avoid oversized portraits.
- Avoid cartoon-style avatars unless explicitly required.
- Use appropriate image assets and respect their licensing terms.

Avatars should support the story, not become the focal point.

## 9.4 SVG implementation

SVG is appropriate for custom product illustrations.

Use:

- `<defs>` for reusable gradients, clipping paths, and SVG definitions.
- `<clipPath>` for circular avatar crops.
- `<linearGradient>` for restrained surface treatments.
- Clear, descriptive SVG IDs.
- Accessible labels for meaningful illustrations.

Avoid creating unnecessarily complex SVGs when a simpler implementation communicates the same thing.

When editing an existing illustration, preserve its layout and geometry unless the requested change requires otherwise.

# 10. Motion and interaction design

Motion should be subtle and functional.

It should help users understand interactions or add a small amount of life to an otherwise static interface.

Appropriate examples include:

- Subtle hover transitions.
- Small arrow movements on interactive links.
- Gentle background movement.
- Restrained animated flow indicators.
- Loading feedback.
- Clear transitions between interface states.

Avoid:

- Constantly moving decorative elements.
- Large attention-grabbing animations.
- Excessive parallax.
- Shimmering buttons.
- Neon effects.
- Unnecessary entrance animations.
- Animations that make the interface feel slower.

## 10.1 Performance and accessibility

Animations must not compromise performance.

Respect `prefers-reduced-motion`.

Example:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

Do not introduce animations that make important information difficult to read.

# 11. Responsive design

Every Docsmith interface must work across desktop, tablet, and mobile.

Responsive design is not an optional finishing step.

## 11.1 General rules

- Do not assume a desktop viewport.
- Avoid fixed widths that cause horizontal overflow.
- Ensure headings scale appropriately.
- Preserve readable line lengths.
- Maintain usable spacing on smaller screens.
- Ensure buttons and inputs remain easy to interact with.
- Prevent illustrations from being clipped unintentionally.
- Make navigation usable on mobile.
- Ensure tables and dense content have appropriate responsive behaviour.

## 11.2 Mobile considerations

Mobile layouts should not simply be compressed desktop layouts.

Reconsider the composition when necessary.

For example, a two-column hero may become a vertically stacked layout.

Illustrations should remain legible, and important content should not become excessively small just to fit a particular layout.

# 12. Accessibility

Accessibility is part of implementation quality.

Every interface should maintain:

- Readable text contrast.
- Visible keyboard focus states.
- Appropriate semantic HTML.
- Descriptive image alt text.
- Accessible form labels.
- Meaningful button labels.
- Keyboard-operable interactions.
- Reduced-motion support.

Do not use colour as the only indicator of status.

Do not sacrifice readability to preserve a visual effect.

# 13. Design tokens and implementation

The brand identity should be implemented consistently through reusable tokens rather than scattered, independently invented values.

## 13.1 CSS variables

The following is the recommended brand-token structure.

```css
:root {
  /* Brand */
  --brand: #2457c5;
  --brand-hover: #173f91;
  --brand-accent: #477cf0;
  --brand-light: #a9c1ff;
  --brand-subtle: #eaf0ff;
  --brand-tint: #f5f7ff;

  /* Light surfaces */
  --background: #ffffff;
  --foreground: #101828;
  --muted-foreground: #475467;
  --quiet-foreground: #667085;
  --surface: #f7f8fa;
  --surface-raised: #ffffff;
  --surface-brand: #f5f7ff;

  /* Borders */
  --line: #e4e7ec;
  --line-strong: #d0d5dd;

  /* Semantic */
  --success: #16845b;
  --success-surface: #ecfdf3;
  --success-border: #abefc6;
  --warning: #b7791f;
  --error: #d14343;

  /* Dark marketing surfaces */
  --dark-background: #0d0d0d;
  --dark-surface: #1c1c1c;
  --dark-surface-raised: #121212;
  --dark-foreground: #ffffff;
  --dark-muted: #8a8a8a;

  --radius: 0.625rem;
}
```

These tokens establish the intended palette. They do not automatically change existing hardcoded Tailwind classes or SVG attributes. Components must reference the appropriate tokens or use the approved values consistently.

The dark marketing palette and light application palette are distinct surface contexts. Do not assume every page must use the same background.

## 13.2 Tailwind implementation

Tailwind CSS is the preferred styling approach in the current codebase.

Use existing utility conventions and reusable components.

Prefer:

```tsx
className="bg-[#2457C5] hover:bg-[#173F91]"
```

or an appropriately configured semantic token.

Avoid repeatedly introducing slightly different shades of the same colour.

If a design value is used across multiple components, consider centralising it.

## 13.3 Component reuse

Before building a new component, inspect the existing codebase.

Reuse existing:

- Buttons.
- Inputs.
- Form controls.
- Dialogs.
- Navigation elements.
- Typography patterns.
- Layout components.
- Status indicators.

Do not create a second implementation of an existing component merely because it is quicker than finding the original.

Any reusable component must preserve consistent behaviour, accessibility, and styling.

# 14. Brand application across Docsmith

The identity should remain recognisable across all product touchpoints.

## 14.1 Marketing website

The marketing website is the primary expression of the brand.

It should retain:

- The dark editorial direction established by the homepage.
- Instrument Serif for prominent editorial headlines.
- Inter for supporting content.
- Cobalt as the primary accent.
- Generous negative space.
- Subtle borders and surfaces.
- Purposeful illustrations.
- Minimal navigation.

Do not turn the website into a collection of generic SaaS sections.

## 14.2 Early-access and waitlist pages

These pages should feel like natural extensions of the marketing website.

Maintain the same typography, colours, logo treatment, and restrained visual language.

Keep the conversion experience straightforward.

Do not add unnecessary friction or decorative content around the form.

## 14.3 Authentication and onboarding

Authentication and onboarding screens should retain the brand's typography and colour system.

Prioritise clarity and usability.

Use cobalt for primary actions and focus states.

Do not introduce a completely different design language simply because the page is functional rather than promotional.

## 14.4 Application and dashboard

The application should use the same brand identity while prioritising usability and information density.

Use the appropriate light or dark surface context for the existing application design.

Maintain:

- Clear navigation hierarchy.
- Consistent typography.
- Predictable interactive states.
- Restrained brand accents.
- Clear status indicators.
- Consistent spacing.
- Accessible forms and controls.

Do not overuse brand colour in data-heavy areas.

## 14.5 Documentation and technical content

Technical information should prioritise readability.

Use monospace typography where appropriate.

File names, issue IDs, code snippets, and technical diffs should be visually distinguishable without overwhelming the surrounding content.

## 14.6 Social media and promotional materials

Promotional assets should retain the same visual identity.

Use the approved logo, cobalt palette, typography, and visual language.

Avoid introducing unrelated gradients, fonts, or decorative styles that make promotional materials feel disconnected from the product.

# 15. Content and product language

Visual identity and product language should reinforce one another.

Docsmith should be described accurately.

It turns meeting decisions into proposed documentation updates and engineering tasks, which teams can review and approve.

## 15.1 Language principles

Prefer language that is:

- Clear.
- Direct.
- Specific.
- Human.
- Practical.
- Accurate.

Avoid unnecessary jargon and inflated claims.

Do not describe Docsmith as autonomously managing an entire product development process.

Do not imply that proposed changes are automatically approved or executed.

The human review and approval step is an important part of the product's positioning.

## 15.2 UI labels

Use labels that clearly communicate the current state.

Examples:

| State | Suitable wording |
|---|---|
| Generated but not reviewed | Proposed |
| Waiting for team approval | Awaiting review |
| Accepted by the team | Approved |
| Declined by the team | Rejected |
| Work has not started | Not started |
| Work is underway | In progress |

Do not use these labels interchangeably.

# 16. Strict rules for coding agents

This section is mandatory.

Every coding agent working on Docsmith must follow these rules.

### Rule 1: Preserve established brand decisions

Do not independently change the brand palette, logo, typography, or overall visual direction.

### Rule 2: Never modify the approved logo

Use the existing asset. Do not redesign, recolour, distort, recreate, or replace it.

### Rule 3: Cobalt is the primary brand colour

Do not introduce teal, purple, or another colour as an alternative primary accent.

### Rule 4: Preserve the editorial typography system

Inter is the primary sans-serif. Instrument Serif is reserved for prominent editorial headings. Monospace is used for appropriate technical content.

### Rule 5: Avoid generic SaaS design

Do not default to generic card grids, excessive gradients, glassmorphism, decorative icons, or unnecessary dashboard-style layouts.

### Rule 6: Do not redesign what was not requested

When asked to modify a component or page, preserve its existing structure and visual direction unless a broader redesign is explicitly requested.

### Rule 7: Do not add unnecessary features or sections

Do not introduce additional sections, UI elements, interactions, or functionality simply because they are common in other SaaS products.

### Rule 8: Maintain product accuracy

Do not invent product capabilities or depict proposed changes as automatically approved or executed.

### Rule 9: Preserve existing functionality

Visual changes must not break existing integrations, form submissions, navigation, authentication, data handling, or application behaviour.

### Rule 10: Reuse existing components and conventions

Inspect the existing implementation before introducing new components, dependencies, or styling patterns.

### Rule 11: Maintain responsive behaviour

Every new or modified interface must be tested across relevant viewport sizes.

### Rule 12: Maintain accessibility

Preserve semantic structure, keyboard navigation, visible focus states, readable contrast, and reduced-motion support.

### Rule 13: Keep motion restrained

Do not introduce unnecessary animations, shimmer effects, neon effects, or excessive transitions.

### Rule 14: Do not invent design tokens casually

Use established values. If a new token is necessary, keep it consistent with the brand and document its purpose.

### Rule 15: Verify the result

After making changes, inspect the implementation for visual regressions, responsiveness issues, broken interactions, and inconsistencies with this document.

# 17. Working with the design system

Before implementing any new page or component, coding agents should:

1. Read this document.
2. Inspect the existing page and surrounding components.
3. Identify the established design patterns relevant to the task.
4. Reuse existing tokens and components.
5. Make only the changes required by the task.
6. Verify that the implementation remains consistent with the brand.
7. Check responsive behaviour and existing functionality.

When a request conflicts with an established brand rule, do not silently choose one interpretation.

Identify the conflict and ask for clarification when necessary.

The user's explicit instructions for a particular task can authorise a deliberate exception. Such an exception should not automatically become a new global design rule.

# 18. Final design principle

Docsmith should feel like a product built with intention.

Its identity is not dependent on excessive decoration, trendy effects, or visual complexity.

It comes from the consistency of its typography, the confidence of its cobalt palette, the restraint of its layouts, the clarity of its interfaces, and the accuracy of the experiences it presents.

Every implementation should contribute to that identity.

**If a design decision does not improve clarity, usability, consistency, or the product's character, it probably does not need to be there.**

---

**Document authority:** This document is the baseline brand and design implementation standard for Docsmith. All coding agents and contributors must consult and follow it when creating or modifying user-facing interfaces.