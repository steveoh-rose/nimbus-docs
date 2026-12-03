import fs from "node:fs"
import path from "node:path"
import Link from "next/link"

import { CommandMenu } from "@/components/command-menu"
import { MobileNav } from "@/components/mobile-nav"
import { SectionTabs } from "@/components/section-tabs"
import { GitHubMarkIcon } from "@/components/icons"
import { NimbusLogo } from "@/components/brand/brand-art"
import { siteConfig } from "@/lib/nav-config"

function nimbusVersion() {
  try {
    const meta = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src", "nimbus", "SOURCE.json"), "utf8"))
    return meta.sources["nimbus-ui"].version as string
  } catch {
    return null
  }
}

export function SiteHeader() {
  const version = nimbusVersion()
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-8 px-4 lg:px-8">
        <MobileNav />

        <Link href="/" aria-label={`${siteConfig.name} home`} className="flex shrink-0 items-center rounded-md py-1">
          <NimbusLogo width={84} />
        </Link>

        <div className="hidden lg:block">
          <SectionTabs />
        </div>

        <div className="ml-auto flex flex-1 items-center justify-end gap-4 lg:flex-none">
          <CommandMenu />
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={version ? `nimbus-ui v${version} on GitHub` : "nimbus-ui on GitHub"}
            className="hidden h-[30px] items-center gap-1.5 rounded-md border bg-background px-2.5 text-[0.8rem] font-semibold text-foreground transition-colors hover:bg-muted sm:inline-flex"
          >
            <GitHubMarkIcon className="size-4" />
            {version ? `v${version}` : "GitHub"}
          </a>
        </div>
      </div>
    </header>
  )
}
