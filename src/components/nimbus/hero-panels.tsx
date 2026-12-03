"use client"

import {
  Button,
  Checkbox,
  ComboBox,
  Menu,
  MenuTrigger,
  Radio,
  Spinner,
  Switch,
  TextInput,
} from "@nimbus/core"
import { Add, Cancel, ChevronDown, Delete, Edit } from "@nimbus/assets/icons/app"

import { BrandGlyph } from "@/components/content/brand-glyph"

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      data-nimbus-canvas
      className={"overflow-hidden rounded-xl border bg-white text-left shadow-[0_1px_3px_rgba(22,38,63,0.06)] " + (className ?? "")}
    >
      {children}
    </div>
  )
}

function DismissButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-6 items-center justify-center rounded-full border text-foreground/60 hover:bg-muted hover:text-foreground"
    >
      <Cancel className="size-3" />
    </button>
  )
}

/**
 * The home page's component gallery: three columns of small, working Nimbus examples (form
 * controls, actions and notices, account flows). Everything is a real nimbus-ui component; the
 * cards around them are plain layout.
 */
export function HeroPanels() {
  return (
    <div className="grid gap-8 rounded-2xl border bg-[color-mix(in_srgb,var(--color-bg-200)_45%,white)] p-6 md:grid-cols-2 md:p-10 xl:grid-cols-3">
      {/* ---------------------------------------------------------------- Form controls */}
      <div className="flex flex-col gap-7">
        <TextInput label="Your email" placeholder="john@email.com" hint="We won't share your email" required fullWidth />
        <div className="grid gap-1.5">
          <span className="text-sm font-semibold">
            State <span className="text-[var(--color-error-400)]">*</span>
          </span>
          <ComboBox aria-label="State" placeholder="Select one">
            <ComboBox.Item>New South Wales</ComboBox.Item>
            <ComboBox.Item>Queensland</ComboBox.Item>
            <ComboBox.Item>Victoria</ComboBox.Item>
          </ComboBox>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Checkbox defaultSelected>
            <span className="sr-only">Preference</span>
          </Checkbox>
          <Switch defaultSelected>
            <span className="sr-only">Enabled</span>
          </Switch>
          <Radio.Group aria-label="Plan" defaultValue="b" orientation="horizontal">
            <Radio value="a">
              <span className="sr-only">Option A</span>
            </Radio>
            <Radio value="b">
              <span className="sr-only">Option B</span>
            </Radio>
          </Radio.Group>
          <Spinner aria-label="Loading" />
        </div>
        <Card className="p-4">
          <p className="mb-3 text-xs text-muted-foreground">Actions</p>
          <ul className="space-y-3 text-sm">
            {[
              { icon: Add, title: "New file", desc: "Create a new file", key: "⌘N" },
              { icon: Edit, title: "Edit file", desc: "Make changes", key: "⌘E" },
              { icon: Delete, title: "Delete file", desc: "Move to trash", key: "⌘⇧D", danger: true },
            ].map(({ icon: Icon, title, desc, key, danger }) => (
              <li key={title} className={"flex items-start gap-3 " + (danger ? "text-[var(--color-error-400)]" : "")}>
                <Icon className="mt-0.5 size-4 shrink-0" />
                <span className="flex-1">
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-xs text-muted-foreground">{desc}</span>
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">{key}</kbd>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* ---------------------------------------------------------------- Actions and notices */}
      <div className="flex flex-col gap-7">
        <Card className="p-5">
          <p className="mb-4 text-sm font-semibold">Button variants</p>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="primary" size="sm">Primary</Button>
            <Button variant="secondary" size="sm">Secondary</Button>
            <Button variant="outline" size="sm">Outline</Button>
            <Button variant="ghost" size="sm">Ghost</Button>
            <Button variant="subtle" size="sm">Subtle</Button>
            <Button variant="negative" size="sm">Delete</Button>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <MenuTrigger>
              <Button variant="outline" size="sm">
                Actions <ChevronDown />
              </Button>
              <Menu>
                <Menu.Item>Rename</Menu.Item>
                <Menu.Item>Duplicate</Menu.Item>
                <Menu.Item>Delete</Menu.Item>
              </Menu>
            </MenuTrigger>
            <Button variant="primary" size="sm" loading loadingText="Saving" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3 p-4">
            <BrandGlyph name="Incentives" gradient="purple-rain" size={30} />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold">You have 2 credits left</p>
              <p className="text-xs text-muted-foreground">Get a paid plan for more credits</p>
            </div>
            <Button variant="outline" size="sm" rounded>
              Upgrade
            </Button>
          </div>
          <div className="flex items-center justify-between gap-4 border-t p-4">
            <div>
              <p className="text-xs font-semibold">Allow notifications</p>
              <p className="text-xs text-muted-foreground">Receive push notifications from Nimbus</p>
            </div>
            <Switch defaultSelected>
              <span className="sr-only">Allow notifications</span>
            </Switch>
          </div>
        </Card>
      </div>

      {/* ---------------------------------------------------------------- Account flows */}
      <div className="flex flex-col gap-7 md:col-span-2 xl:col-span-1">
        <Card className="relative p-5 text-center">
          <div className="absolute top-4 right-4">
            <DismissButton label="Close" />
          </div>
          <div className="mx-auto flex size-16 items-center justify-center rounded-full border bg-[var(--color-bg-200)]">
            <BrandGlyph name="Users" gradient="purple-rain" size={42} />
          </div>
          <p className="mt-3 text-sm font-semibold">Create an account</p>
          <p className="mt-2 text-xs text-muted-foreground">Start your free 7-day trial. No credit card required.</p>
          <div className="mt-4 grid gap-3">
            <Button variant="primary" fullWidth rounded>
              Get started
            </Button>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              <span className="h-px flex-1 bg-[var(--border)]" />
              OR
              <span className="h-px flex-1 bg-[var(--border)]" />
            </div>
            <Button variant="outline" fullWidth rounded>
              Continue with email
            </Button>
          </div>
        </Card>
        <Card>
          <div className="flex items-start justify-between gap-3 p-4">
            <div>
              <p className="text-sm font-semibold">Unsaved changes</p>
              <p className="mt-1 text-xs text-muted-foreground">Do you want to save or discard changes?</p>
            </div>
            <DismissButton label="Dismiss" />
          </div>
          <div className="grid grid-cols-2 gap-2.5 border-t p-4">
            <Button variant="secondary" size="sm" fullWidth>
              Discard
            </Button>
            <Button variant="primary" size="sm" fullWidth>
              Save changes
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
