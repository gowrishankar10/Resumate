# 🎨 Glass UI Component Examples

This guide shows how to use the new glass UI components in your Resume Builder.

## 📦 Available Components

### 1. GlassCard
A reusable card component with glassmorphism styling.

```tsx
import { GlassCard } from "@/components/ui/GlassCard";

<GlassCard variant="default" hover={true} glow={false}>
  <h3 className="glass-heading">Personal Information</h3>
  <p className="glass-text">Your content here</p>
</GlassCard>
```

**Props:**
- `variant`: "default" | "light" | "strong" | "dark"
- `hover`: boolean - Enable hover lift effect
- `glow`: boolean - Add extra glow/shadow

### 2. GlassPanel
A panel container with glass styling and padding options.

```tsx
import { GlassPanel } from "@/components/ui/GlassPanel";

<GlassPanel variant="default" padding="md" hover={false}>
  <h2 className="glass-heading">Section Title</h2>
  <p className="glass-text">Content goes here</p>
</GlassPanel>
```

**Props:**
- `variant`: "default" | "light" | "strong"
- `padding`: "none" | "sm" | "md" | "lg"
- `hover`: boolean - Enable hover effect

### 3. GlassInput
A styled input field with glass effect.

```tsx
import { GlassInput } from "@/components/ui/GlassInput";

<GlassInput
  label="Full Name"
  placeholder="Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  error={errors.name}
/>
```

### 4. GlassTextarea
A styled textarea with glass effect.

```tsx
import { GlassTextarea } from "@/components/ui/GlassTextarea";

<GlassTextarea
  label="Professional Summary"
  placeholder="Write a brief summary..."
  rows={4}
  value={summary}
  onChange={(e) => setSummary(e.target.value)}
/>
```

### 5. ProgressBar
A wizard progress indicator with glass styling.

```tsx
import { ProgressBar } from "@/components/ResumeBuilder/wizard/ProgressBar";

<ProgressBar
  currentStep={2}
  totalSteps={5}
  steps={["Personal", "Education", "Experience", "Skills", "Review"]}
/>
```

### 6. FormWizard
A complete wizard component for multi-step forms.

```tsx
import { FormWizard } from "@/components/ResumeBuilder/wizard/FormWizard";

const steps = [
  { id: "personal", title: "Personal Info", component: <PersonalForm /> },
  { id: "education", title: "Education", component: <EducationForm /> },
  { id: "experience", title: "Experience", component: <ExperienceForm /> },
];

<FormWizard
  steps={steps}
  onComplete={(data) => console.log("Completed!", data)}
  onStepChange={(step) => console.log("Step:", step)}
/>
```

## 🎨 CSS Utility Classes

### Glass Backgrounds
```tsx
<div className="glass">Default glass effect</div>
<div className="glass-light">Lighter glass effect</div>
<div className="glass-strong">Stronger glass effect</div>
<div className="glass-dark">Dark glass effect</div>
```

### Glass Hover Effects
```tsx
<div className="glass glass-hover">Hover to lift</div>
```

### Glass Inputs
```tsx
<input className="glass-input" type="text" />
```

### Glass Buttons
```tsx
<button className="glass-button">Glass Button</button>
```

### Glass Text
```tsx
<h1 className="glass-heading">Heading</h1>
<p className="glass-text">Regular text</p>
<span className="glass-subtle">Subtle text</span>
```

### Glass Shadows
```tsx
<div className="glass shadow-glass-sm">Small shadow</div>
<div className="glass shadow-glass-md">Medium shadow</div>
<div className="glass shadow-glass-lg">Large shadow</div>
```

## 📝 Example: Refactored Form Section

### Before:
```tsx
<div className="glass rounded-2xl p-6">
  <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
  <input className="w-full px-4 py-2.5 rounded-xl border border-gray-200" />
</div>
```

### After:
```tsx
<GlassPanel variant="default" padding="md">
  <h3 className="glass-heading text-xl font-semibold mb-4">Personal Information</h3>
  <GlassInput label="Full Name" placeholder="Enter your name" />
</GlassPanel>
```

## 🎯 Example: Complete Form Section

```tsx
import { GlassPanel } from "@/components/ui/GlassPanel";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassTextarea } from "@/components/ui/GlassTextarea";
import { Button } from "@/components/ui/Button";

export function PersonalInfoForm() {
  return (
    <GlassPanel variant="default" padding="lg" hover={false}>
      <h2 className="glass-heading text-2xl font-bold mb-6">
        Personal Information
      </h2>
      
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <GlassInput
          label="Full Name *"
          placeholder="John Doe"
          required
        />
        <GlassInput
          label="Email *"
          type="email"
          placeholder="john@example.com"
          required
        />
        <GlassInput
          label="Phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
        />
        <GlassInput
          label="Professional Title"
          placeholder="Senior Software Engineer"
        />
      </div>
      
      <GlassTextarea
        label="Professional Summary"
        placeholder="Write a brief professional summary..."
        rows={4}
      />
      
      <div className="mt-6 flex justify-end">
        <Button variant="primary">Save & Continue</Button>
      </div>
    </GlassPanel>
  );
}
```

## 🚀 Next Steps

1. **Replace existing form sections** with glass components
2. **Add hover effects** to interactive elements
3. **Implement wizard flow** for step-by-step building
4. **Create glass-themed templates** for resume preview
5. **Add animations** for smooth transitions

---

**Happy Building! 🎨✨**


