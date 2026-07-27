"use client";

import { useEffect, useState } from "react";
import {
  AsciiHero,
  Aurora,
  BeforeAfter,
  BigBack,
  Button,
  ChatBubble,
  ChatFAB,
  CommunityBadge,
  EyebrowPill,
  GlassCard,
  GradientText,
  LogoRow,
  MockIDE,
  PricingCard,
  PromptHero,
  Sparkle,
  StatCounter,
  StatusDot,
  StickyBanner,
  WibblingSpinner,
  WordRoll,
  type IdeToken,
  type LogoRowItem,
} from "performative-ui";

/* ------------------------------------------------------------------ *
 * alpineworks.io — five earnest little MIT-licensed Go packages,
 * presented with the full conviction of a $2B frontier-AI platform.
 * Built entirely from performative-ui components, rethemed glacier.
 * ------------------------------------------------------------------ */

const GH = "https://github.com/alpineworks";

// Glacier wash that drifts behind the whole page (x/y/size are %). Spread
// top-to-bottom so no band of the viewport reads as flat black.
const GLACIER_BLOBS = [
  { color: "rgba(56, 189, 248, 0.40)", x: 20, y: 14, size: 56 },
  { color: "rgba(129, 140, 248, 0.32)", x: 80, y: 40, size: 52 },
  { color: "rgba(94, 234, 212, 0.30)", x: 34, y: 68, size: 58 },
  { color: "rgba(56, 189, 248, 0.26)", x: 78, y: 90, size: 46 },
];

const PACKAGES: {
  name: string;
  glyph: string;
  tagline: string;
}[] = [
  {
    name: "ootel",
    glyph: "✦",
    tagline:
      "OpenTelemetry, performatively. Traces so clean your seed investors ask for a follow-on.",
  },
  {
    name: "gomediamtx",
    glyph: "◈",
    tagline:
      "A Go client for MediaMTX. Your baby monitor is now, technically, a media company.",
  },
  {
    name: "go-litime-bluetooth",
    glyph: "❊",
    tagline:
      "Reads LiTime LiFePO₄ cells over BLE. Edge inference — literally at the edge of the garage.",
  },
  {
    name: "go-victron-ble",
    glyph: "✷",
    tagline:
      "Decrypts Victron solar telemetry straight out of the air. No pairing, no handshake — a genuinely passive income stream.",
  },
  {
    name: "rfc9457",
    glyph: "⌘",
    tagline:
      "Problem Details for HTTP APIs. Return your 500s with the gravitas of a Series B.",
  },
  {
    name: "wsdot",
    glyph: "▲",
    tagline:
      "Washington State DOT, in Go. Real-time mountain-pass telemetry for your alpine data platform.",
  },
];

const BACKERS: LogoRowItem[] = [
  { kind: "node", node: "Sequoia Homelab", key: "seq" },
  { kind: "node", node: "a16z (my other laptop)", key: "a16z" },
  { kind: "node", node: "Y Combinator (W-rejected)", key: "yc" },
  { kind: "node", node: "NASA (aspirational)", key: "nasa" },
  { kind: "node", node: "The Municipality of Snoqualmie", key: "snq" },
];

const IDE_TOKENS: IdeToken[] = [
  { c: "package ", cls: "key" },
  { c: "main\n\n" },
  { c: "import ", cls: "key" },
  { c: '"alpineworks.io/ootel"', cls: "str" },
  { c: "\n\n" },
  { c: "func ", cls: "key" },
  { c: "main", cls: "fn" },
  { c: "() {\n\t" },
  { c: "otel, _ := ootel." },
  { c: "New", cls: "fn" },
  { c: "(" },
  { c: '"frontier"', cls: "str" },
  { c: ")\n\t" },
  { c: "defer", cls: "key" },
  { c: " otel." },
  { c: "Shutdown", cls: "fn" },
  { c: "()\n\t" },
  { c: "// ship telemetry the investors can see", cls: "com" },
  { c: "\n}" },
];

/** Gate content that self-randomizes at mount (e.g. WibblingSpinner's verb)
 *  so the server and client agree on first paint. */
function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
}

function GoGet({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  const cmd = `go get alpineworks.io/${name}`;
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(cmd);
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
      className="ggt"
      aria-label={`Copy: ${cmd}`}
    >
      <span className="ggt-prompt">$</span>
      <span className="ggt-cmd">{cmd}</span>
      <span className="ggt-hint">{copied ? "copied" : "copy"}</span>
    </button>
  );
}

function Section({
  eyebrow,
  title,
  children,
  narrow,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  children: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <section className="sec">
      <div className={narrow ? "wrap wrap-narrow" : "wrap"}>
        {eyebrow ? (
          <div className="sec-eyebrow">
            <EyebrowPill>{eyebrow}</EyebrowPill>
          </div>
        ) : null}
        {title ? <h2 className="sec-title">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* page-wide ambient background */}
      <div className="page-bg" aria-hidden="true">
        <Aurora blobs={GLACIER_BLOBS} blur={80} />
      </div>

      {/* funding-round announcement */}
      <StickyBanner
        trailing={
          <Button variant="ghost" size="sm" as="a" href={GH}>
            Read the announcement →
          </Button>
        }
      >
        alpineworks closes an oversubscribed <b>$0</b> pre-seed, led by nobody.
      </StickyBanner>

      {/* ---------------- HERO ---------------- */}
      <header className="hero">
        <AsciiHero
          variant="bare"
          colorful
          baseOpacity={0.14}
          spotlightOpacity={0.85}
          spotlightRadius={11}
        />
        <div className="hero-inner">
          <div className="hero-eyebrow">
            <EyebrowPill statusColor="var(--pui-success)">
              online · unsupervised
            </EyebrowPill>
          </div>

          <h1 className="wordmark">
            <GradientText as="span">alpineworks</GradientText>
          </h1>

          <p className="hero-serif">
            Infrastructure for the frontier homelab.
          </p>

          <p className="hero-import">
            <span className="dim">go get alpineworks.io/</span>
            <WordRoll
              words={PACKAGES.map((p) => p.name)}
              intervalMs={1900}
              gradient
            />
          </p>

          <div className="hero-cta">
            <PromptHero
              placeholder="Describe the microservice you're avoiding writing…"
              ctaLabel="Generate"
              onSubmit={() => window.open(GH, "_blank", "noopener")}
            />
          </div>

          <div className="hero-actions">
            <Button variant="glow" sparkle as="a" href={GH}>
              go get everything
            </Button>
            <Button variant="ghost" as="a" href={`${GH}/alpineworks.io`}>
              Read the whitepaper
            </Button>
          </div>

          <div className="hero-status">
            <StatusDot color="var(--pui-success)" />
            <span>all systems performative —&nbsp;</span>
            <ClientOnly>
              <WibblingSpinner verbInterval={3000} info="synthesizing go.mod" />
            </ClientOnly>
          </div>
        </div>
      </header>

      {/* ---------------- BACKERS ---------------- */}
      <Section>
        <LogoRow heading="Backed by" logos={BACKERS} />
      </Section>

      {/* ---------------- STATS ---------------- */}
      <Section>
        <div className="stats">
          {[
            { target: 5, suffix: "", label: "production packages" },
            { target: 12847, suffix: "", label: "GitHub stars*" },
            { target: 0, suffix: "", label: "breaking changes this week" },
            { target: 99.99, suffix: "%", label: "vibes uptime" },
          ].map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-num">
                <StatCounter
                  target={s.target}
                  format={(n) =>
                    s.suffix === "%"
                      ? n.toFixed(2) + "%"
                      : Math.round(n).toLocaleString()
                  }
                />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="footnote">* stars are aspirational and denominated in intent.</p>
      </Section>

      {/* ---------------- THE PLATFORM ---------------- */}
      <Section
        eyebrow="The platform"
        title={
          <>
            Five primitives.{" "}
            <GradientText as="em" static>
              One namespace.
            </GradientText>
          </>
        }
      >
        <div className="cards">
          {PACKAGES.map((p) => (
            <GlassCard key={p.name} glowOnHover>
              <GlassCard.Icon>{p.glyph}</GlassCard.Icon>
              <GlassCard.Title>{p.name}</GlassCard.Title>
              <GlassCard.Body>{p.tagline}</GlassCard.Body>
              <GoGet name={p.name} />
              <GlassCard.Link href={`${GH}/${p.name}`}>
                View source →
              </GlassCard.Link>
            </GlassCard>
          ))}
          <GlassCard breathing>
            <GlassCard.Icon>
              <Sparkle />
            </GlassCard.Icon>
            <GlassCard.Title>your package here</GlassCard.Title>
            <GlassCard.Body>
              Ship a Go module worth importing and it, too, could be
              breathlessly over-described on this page.
            </GlassCard.Body>
            <GlassCard.Link href={`${GH}`}>Open a PR →</GlassCard.Link>
          </GlassCard>
        </div>
      </Section>

      {/* ---------------- INSTALL DEMO ---------------- */}
      <Section
        eyebrow="Time to first trace"
        title={<>Three lines to observable.</>}
        narrow
      >
        <MockIDE
          filename="main.go"
          tokens={IDE_TOKENS}
          loop
          thinkingLabel="alpineworks is writing…"
        />
      </Section>

      {/* ---------------- BEFORE / AFTER ---------------- */}
      <Section eyebrow="The migration" narrow>
        <BeforeAfter
          brand="with alpineworks"
          beforeLabel="Rolled by hand"
          afterLabel="go get alpineworks.io/ootel"
          before={[
            "247 lines of OTEL boilerplate",
            "three mystery goroutine leaks",
            "a dashboard nobody opens",
            "on-call, existentially",
          ]}
          after={[
            "otel.New(\"frontier\")",
            "defer otel.Shutdown()",
            "traces the investors can see",
            "asleep by 10pm",
          ]}
        />
      </Section>

      {/* ---------------- PRICING ---------------- */}
      <Section
        eyebrow="Pricing"
        title={
          <>
            Simple, transparent,{" "}
            <GradientText as="em" static>
              and always $0.
            </GradientText>
          </>
        }
      >
        <div className="pricing">
          <PricingCard>
            <PricingCard.Tier>Hobby</PricingCard.Tier>
            <PricingCard.Amount unit="/mo">$0</PricingCard.Amount>
            <PricingCard.Blurb>
              For indie hackers and the merely curious.
            </PricingCard.Blurb>
            <PricingCard.Features>
              <li>All five packages</li>
              <li>MIT license</li>
              <li>Community support (me, eventually)</li>
              <li>Unlimited go get</li>
            </PricingCard.Features>
            <PricingCard.CTA href={GH}>go get</PricingCard.CTA>
          </PricingCard>

          <PricingCard featured>
            <PricingCard.Flag>Most performative</PricingCard.Flag>
            <PricingCard.Tier>Pro</PricingCard.Tier>
            <PricingCard.Amount unit="/mo">$0</PricingCard.Amount>
            <PricingCard.Blurb>
              For teams shipping at frontier scale.
            </PricingCard.Blurb>
            <PricingCard.Features>
              <li>Everything in Hobby</li>
              <li>Semantic versioning*</li>
              <li>99.99% uptime (of GitHub)</li>
              <li>Priority issues (still free)</li>
              <li>A CHANGELOG.md</li>
            </PricingCard.Features>
            <PricingCard.CTA href={GH}>go get</PricingCard.CTA>
          </PricingCard>

          <PricingCard>
            <PricingCard.Tier>Enterprise</PricingCard.Tier>
            <PricingCard.Amount>Let&apos;s talk</PricingCard.Amount>
            <PricingCard.Blurb>
              For organizations with a procurement department.
            </PricingCard.Blurb>
            <PricingCard.Features>
              <li>SSO (the repo is public)</li>
              <li>Air-gapped (git clone it)</li>
              <li>A dedicated Slack channel you&apos;ll mute</li>
              <li>My personal phone number*</li>
            </PricingCard.Features>
            <PricingCard.CTA href={GH}>Book a demo</PricingCard.CTA>
          </PricingCard>
        </div>
        <p className="footnote">
          * semantic versioning and phone number both offered in good faith.
        </p>
      </Section>

      {/* ---------------- CLOSING CTA ---------------- */}
      <Section narrow>
        <div className="waitlist">
          <h2 className="sec-title">
            Star it. Import it.{" "}
            <GradientText as="em" static>
              Ship it.
            </GradientText>
          </h2>
          <p className="hero-serif small">
            No account, no waitlist, no call with sales. Just{" "}
            <code>go get</code>.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Button variant="glow" sparkle as="a" href={GH}>
              go get everything
            </Button>
            <Button
              variant="ghost"
              as="a"
              href="https://pkg.go.dev/alpineworks.io"
            >
              Browse the docs
            </Button>
          </div>
          <div className="community">
            <CommunityBadge
              title="Star us on GitHub"
              subtitle={
                <>
                  <b>12,847</b> stars · +184 this week*
                </>
              }
              href={GH}
            />
          </div>
        </div>
      </Section>

      {/* ---------------- FOOTER ---------------- */}
      <BigBack
        company="alpineworks"
        gradient
        columns={[
          {
            heading: "Packages",
            links: PACKAGES.map((p) => ({
              label: p.name,
              href: `${GH}/${p.name}`,
            })),
          },
          {
            heading: "Company",
            links: [
              { label: "About", href: GH },
              { label: "Careers (0 open)", href: GH },
              { label: "Press kit", href: GH },
              { label: "The vision", href: GH },
            ],
          },
          {
            heading: "Resources",
            links: [
              { label: "Docs (the README)", href: GH },
              { label: "Changelog", href: GH },
              { label: "Status", href: GH },
              { label: "Whitepaper", href: GH },
            ],
          },
        ]}
        social={[
          { label: "GitHub", href: GH },
          { label: "pkg.go.dev", href: "https://pkg.go.dev/alpineworks.io" },
        ]}
        copyright="© 2026 alpineworks. All rights reserved. Some rights performed."
      />

      {/* floating assistant */}
      <ChatFAB
        label="Ask alpineworks AI"
        popover={
          <>
            <ChatFAB.Header>alpineworks AI</ChatFAB.Header>
            <ChatFAB.Body>
              <ChatBubble role="user">Is this production ready?</ChatBubble>
              <ChatBubble role="ai" agent="alpineworks" thinking="reasoning…">
                It&apos;s Go. It&apos;s been production ready the whole time.
              </ChatBubble>
            </ChatFAB.Body>
          </>
        }
      />
    </main>
  );
}
