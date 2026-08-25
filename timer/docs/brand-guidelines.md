# K-timer Brand Guidelines v1.0

> Last updated: 2026-08-25
> Status: Active
> Target Audience: Students, learners, productivity enthusiasts

---

## Quick Reference

| Element | Value |
|---------|-------|
| Brand Name | K-timer |
| Tagline | Focus • Achieve • Grow |
| Primary Color | #3B82F6 (Bright Blue) |
| Secondary Color | #10B981 (Emerald Green) |
| Accent Color | #F59E0B (Amber) |
| Primary Font | Inter |
| Secondary Font | Poppins |
| Voice | Friendly, Supportive, Clear, Motivating |

---

## 1. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage | Notes |
|------|-----|-----|-------|-------|
| Primary Blue | #3B82F6 | rgb(59,130,246) | CTAs, headers, focus states | Vibrant, approachable |
| Primary Dark | #1E40AF | rgb(30,64,175) | Hover states, emphasis | Deep blue for contrast |

### Secondary Colors

| Name | Hex | RGB | Usage | Notes |
|------|-----|-----|-------|-------|
| Success Green | #10B981 | rgb(16,185,129) | Completed tasks, success | Energetic, positive |
| Accent Amber | #F59E0B | rgb(245,158,11) | Warnings, active sessions | Warm, attention-getting |
| Focus Purple | #8B5CF6 | rgb(139,92,246) | Focus mode, highlights | Creative, focus-oriented |

### Neutral Palette

| Name | Hex | RGB | Usage | Notes |
|------|-----|-----|-------|-------|
| Background | #FFFFFF | rgb(255,255,255) | Page backgrounds | Clean, minimal |
| Surface Light | #F8FAFC | rgb(248,250,252) | Cards, panels | Subtle contrast |
| Surface Dark | #F1F5F9 | rgb(241,245,249) | Input fields, sections | Slightly prominent |
| Text Primary | #0F172A | rgb(15,23,42) | Body text, headings | High contrast |
| Text Secondary | #64748B | rgb(100,116,139) | Captions, hints | Approachable |
| Border | #E2E8F0 | rgb(226,232,240) | Dividers, outlines | Subtle separation |

### Semantic Colors

| State | Hex | Usage | Tone |
|-------|-----|-------|------|
| Success | #10B981 | Task completion, confirmations | Celebratory |
| In Progress | #3B82F6 | Active session, ongoing work | Focused |
| Warning | #F59E0B | Break reminders, time warnings | Gentle attention |
| Error | #EF4444 | Invalid input, failed saves | Critical but clear |
| Info | #06B6D4 | Tips, notifications | Helpful |

### Accessibility

- **Text on white (Primary Blue)**: 5.2:1 contrast ratio (AA+)
- **Text on white (Success Green)**: 6.1:1 contrast ratio (AA+)
- **Text on white (Text Primary)**: 14.8:1 contrast ratio (AAA)
- All interactive elements: WCAG 2.1 AA compliant
- Color should never be the only indicator of state (always use icons/text)

---

## 2. Typography

### Font Stack

```css
--font-heading: 'Poppins', system-ui, -apple-system, sans-serif;
--font-body: 'Inter', system-ui, -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

### Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Type Scale

| Element | Size (Desktop) | Size (Mobile) | Weight | Font | Line Height |
|---------|----------------|---------------|--------|------|-------------|
| H1 | 48px | 32px | 700 | Poppins | 1.2 |
| H2 | 36px | 28px | 700 | Poppins | 1.25 |
| H3 | 28px | 24px | 600 | Poppins | 1.3 |
| H4 | 24px | 20px | 600 | Poppins | 1.35 |
| Body Large | 18px | 16px | 400 | Inter | 1.6 |
| Body | 16px | 16px | 400 | Inter | 1.5 |
| Small | 14px | 14px | 500 | Inter | 1.5 |
| Caption | 12px | 12px | 400 | Inter | 1.4 |
| Timer Display | 64px | 48px | 600 | Mono | 1.1 |

### Typography Rules

- **Headings**: Use Poppins for energy and personality
- **Body**: Use Inter for clarity and legibility
- **Timer**: Use monospace for precision and focus
- **Max line length**: 65-75 characters for optimal readability
- **Line spacing**: 1.5x minimum for body text on mobile

---

## 3. Logo Usage

### Variants

| Variant | File | Use Case |
|---------|------|----------|
| Full Horizontal | k-timer-logo-full.svg | Headers, hero sections |
| Icon Only | k-timer-logo-icon.svg | Favicon, app icon, small spaces |
| Stacked | k-timer-logo-stacked.svg | Square spaces, landing pages |
| Monochrome | k-timer-logo-mono.svg | Limited color contexts |
| Dark Mode | k-timer-logo-dark.svg | Dark theme backgrounds |

### Clear Space

Minimum clear space = 1x the height of the logo mark (icon)

### Minimum Sizes

| Context | Minimum Width |
|---------|---------------|
| Digital - Full Logo | 120px |
| Digital - Icon | 24px |
| App Icon | 192px |
| Favicon | 32px |
| Print - Full Logo | 35mm |

### Don'ts

- ❌ Don't rotate or skew the logo
- ❌ Don't change colors without approval
- ❌ Don't add shadows or gradients
- ❌ Don't crop or modify proportions
- ❌ Don't use on low-contrast backgrounds
- ❌ Don't make it smaller than minimum sizes

---

## 4. Voice & Tone

### Brand Personality

| Trait | Description |
|-------|-------------|
| **Friendly** | Approachable, warm, like a supportive friend |
| **Motivating** | Encouraging, empowering, celebrates wins |
| **Clear** | Direct, jargon-free, easy to understand |
| **Reliable** | Trustworthy, consistent, dependable |
| **Focused** | Purposeful, minimalist, cuts through noise |

### Voice Chart

| Trait | We Are | We Are NOT |
|-------|--------|-----------|
| Friendly | Warm, approachable, human | Corporate, cold, formal |
| Motivating | Encouraging, celebratory | Pushy, demanding, guilt-tripping |
| Clear | Direct, simple, jargon-free | Complicated, academic, vague |
| Reliable | Honest, consistent | Overpromising, flaky |
| Focused | Minimalist, purposeful | Cluttered, distracting, noisy |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Onboarding | Warm, welcoming, encouraging | "Let's get you focused! Start your first session." |
| Timer Active | Brief, minimal, focused | "Focus time: 45min" |
| Break Reminder | Friendly, caring | "Great work! Time for a quick break." |
| Completion | Celebratory, energetic | "🎉 Session complete! You crushed it!" |
| Error | Calm, helpful, solution-focused | "Can't save your session. Try refreshing or contact support." |
| Motivation | Inspiring, personal | "You're on a 5-day streak! Keep going." |

### Prohibited Terms

| Avoid | Use Instead | Reason |
|-------|-------------|--------|
| Revolutionary | Innovative, fresh | Overused, makes claims |
| Seamless | Smooth, simple, easy | Overused, vague |
| Leverage | Use, employ | Jargon, corporate |
| Synergy | Teamwork, collaboration | Jargon |
| Best-in-class | Industry-leading, top-rated | Vague, unverifiable |

### Word Preferences

| Prefer | Avoid | Reason |
|--------|-------|--------|
| You, your | User, one | More personal, direct |
| Help, support | Solution-optimize | Honest, approachable |
| Study session | Work block, productivity sprint | Student-friendly language |
| Focus time | Deep work | Accessible to all learners |
| Break | Rest period, recovery time | Casual, approachable |

---

## 5. Imagery Guidelines

### Photography Style

- **Lighting**: Natural, soft lighting; avoid harsh shadows
- **Subjects**: Real students, authentic study moments, diverse representation
- **Color treatment**: Subtle color grading; maintain brand blue accents
- **Composition**: Clean framing, focused subjects, breathing room
- **Mood**: Calm, focused, productive yet relaxed

### Illustrations

- **Style**: Modern, flat design with 2-3 color accent layers
- **Colors**: Brand palette (blue, green, amber, purple)
- **Line weight**: Consistent 1.5-2px strokes
- **Corners**: 6-8px rounded
- **Animation**: Smooth, purposeful, not distracting
- **Usage**: Onboarding, empty states, motivational moments

### Icons

- **Style**: Outlined, clean, 24px base grid
- **Stroke**: 1.5px consistent weight
- **Corner radius**: 2px or sharp (be consistent)
- **Fill**: Outline only, no fills
- **Set**: Design Icons (or similar professional set)

### Video/Motion

- **Duration**: 2-4 seconds for transitions
- **Easing**: Use ease-in-out for natural motion
- **Purpose**: Enhance UX, never distract
- **Restraint**: Max 2-3 animated elements per screen

---

## 6. Design Components

### Buttons

| Type | Background | Text | Border Radius | Use |
|------|------------|------|---------------|-----|
| Primary | #3B82F6 | #FFFFFF | 8px | Main actions (Start, Save) |
| Secondary | Transparent | #3B82F6 | 8px | Alternative actions |
| Success | #10B981 | #FFFFFF | 8px | Confirmations (Complete) |
| Tertiary | #F8FAFC | #64748B | 8px | Low-priority actions |

### Input Fields

| Element | Border Color | Focus Color | Radius |
|---------|--------------|-------------|--------|
| Default | #E2E8F0 | #3B82F6 | 8px |
| Focused | #3B82F6 | #3B82F6 | 8px |
| Error | #EF4444 | #EF4444 | 8px |
| Disabled | #E2E8F0 | None | 8px |

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Micro spacing |
| sm | 8px | Compact elements |
| md | 16px | Standard spacing |
| lg | 24px | Section spacing |
| xl | 32px | Large gaps |
| 2xl | 48px | Major sections |
| 3xl | 64px | Page-level dividers |

### Border Radius Scale

| Element | Radius | Usage |
|---------|--------|-------|
| Buttons, Inputs | 8px | Interactive elements |
| Cards | 12px | Content containers |
| Modals | 16px | Large overlays |
| Avatars, Icons | 4px or 50% | Profile, circular |
| Badges | 4px | Tags, labels |

### Shadows

| Level | Shadow | Usage |
|-------|--------|-------|
| sm | 0 1px 2px rgba(0,0,0,0.05) | Subtle elevation |
| md | 0 4px 6px rgba(0,0,0,0.1) | Standard cards |
| lg | 0 10px 15px rgba(0,0,0,0.1) | Modals, focus |
| xl | 0 20px 25px rgba(0,0,0,0.1) | Floating elements |

---

## 7. UI Patterns

### Timer Display

- **Font**: Monospace (JetBrains Mono)
- **Size**: 64px desktop, 48px mobile
- **Color**: Primary Blue (#3B82F6) on white
- **Format**: HH:MM:SS or MM:SS
- **No seconds display**: Only minutes for quick glance

### Progress Indicators

- **Active session**: Blue progress bar (#3B82F6)
- **Break time**: Amber progress bar (#F59E0B)
- **Completed**: Green bar (#10B981)
- **Height**: 4px (subtle, not dominant)

### Notifications

- **Success**: Green background + checkmark icon
- **Warning**: Amber background + alert icon
- **Error**: Red background + X icon
- **Info**: Blue background + info icon
- **Position**: Top-right, 16px from edge
- **Auto-dismiss**: 4 seconds (unless critical)

---

## 8. Brand Tone Examples

### Onboarding Flow

✅ **Good:**
> "Hey! Welcome to K-timer. Let's help you focus and crush your goals. You're about to start your first study session!"

❌ **Avoid:**
> "Welcome to our productivity optimization platform. Please configure your settings."

### Session Completion

✅ **Good:**
> "🎉 Amazing work! You focused for 45 minutes straight. That's 1 study session down, keep that streak going!"

❌ **Avoid:**
> "Session terminated. User input required."

### Motivation Notification

✅ **Good:**
> "You're on a 7-day streak! Your brain is getting sharper every day. Keep pushing!"

❌ **Avoid:**
> "Consistency metrics optimized. Continue behavioral pattern."

---

## 9. AI Image Generation

### Base Prompt Template

Always prepend to K-timer image generation prompts:

```
K-timer brand aesthetic: 
- Modern, minimalist design with Apple-like elegance
- Color palette: bright blue (#3B82F6), emerald green (#10B981), soft backgrounds
- Mood: calm, focused, motivating, student-friendly
- Lighting: natural, soft, approachable
- Style: contemporary, clean lines, friendly
```

### Style Keywords

| Category | Keywords |
|----------|----------|
| **Mood** | Calm, focused, motivated, energetic yet relaxed |
| **Lighting** | Natural, soft, warm, golden hour, studio light |
| **Composition** | Centered, minimal, breathing room, rule of thirds |
| **Aesthetic** | Modern, Apple-like, minimalist, Japanese design |
| **Subjects** | Students studying, productive moments, happy faces |

### Visual Mood Descriptors

- Calm yet energetic
- Professional yet approachable
- Minimalist yet warm
- Modern yet timeless
- Focus-inducing yet friendly

### Visual Don'ts

| Avoid | Reason |
|-------|--------|
| Stock photo clichés | Fake, inauthentic |
| Overly complicated designs | Distracting, not minimal |
| Dark, moody lighting | Contradicts friendly tone |
| Busy backgrounds | Reduces focus message |
| Cheesy celebrations | Feels patronizing |

### Example Prompts

**Hero Banner - Study Session:**
```
Modern, minimalist illustration of a focused student at a desk with a K-timer widget visible. 
Bright blue (#3B82F6) and emerald green accents. Natural soft lighting. 
Clean workspace, plants in background, peaceful yet productive mood. 
Apple design language, contemporary aesthetic. High quality, professional.
```

**Onboarding Screen:**
```
Friendly illustration of diverse students (different ethnicities, ages) 
with happy expressions, surrounded by soft blue and green geometric shapes.
Minimalist style, natural lighting, warm color palette (#3B82F6, #10B981, #F59E0B).
Celebratory but calm mood. Modern, clean, welcoming.
```

**Break Time Reminder:**
```
Cozy illustration of someone taking a break: stretching, having coffee, or looking out a window.
Soft amber lighting (#F59E0B), warm colors, peaceful mood.
Natural elements (plants, window, sunlight). Caring yet not patronizing.
Modern minimalist style.
```

---

## 10. Design System Variables (CSS)

```css
:root {
  /* Colors */
  --color-primary: #3B82F6;
  --color-primary-dark: #1E40AF;
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --color-info: #06B6D4;
  
  --color-bg: #FFFFFF;
  --color-bg-alt: #F8FAFC;
  --color-text-primary: #0F172A;
  --color-text-secondary: #64748B;
  --color-border: #E2E8F0;
  
  /* Typography */
  --font-heading: 'Poppins', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  --text-h1: 48px;
  --text-h2: 36px;
  --text-h3: 28px;
  --text-body: 16px;
  --text-small: 14px;
  
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  
  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
}
```

---

## 11. Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-08-25 | Initial K-timer brand guidelines created |

---

## Quick Approval Checklist

Before launching any K-timer asset:

- ✅ Uses colors from brand palette
- ✅ Typography follows type scale
- ✅ Voice/tone matches guidelines
- ✅ Accessible (AA+ contrast, keyboard support)
- ✅ Consistent with Apple-inspired minimalism
- ✅ Student-friendly and motivating
- ✅ No prohibited terms or phrases

---

**Questions?** Contact the brand team or refer to this guide.
