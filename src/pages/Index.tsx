import { useState, type ReactNode } from 'react';
import { useSeoMeta } from '@unhead/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface LinkItem {
  label: string;
  href: string;
  note?: string;
}

interface LinkGroup {
  title: string;
  items: LinkItem[];
}

interface ToolClusterData {
  name: string;
  groups: LinkGroup[];
}

interface ContactItem {
  label: string;
  value: string;
  href: string;
  gold?: boolean;
}

const contactItems: ContactItem[] = [
  { label: 'Signal', value: 'ODELL.42', href: 'https://signal.me/#eu/HRcP2L9gdya44jj6lvfVtPNsyxRdiTsK2GIuAEFuciFj9ePBDHtKAbtGpyEffTsU', gold: true },
  { label: 'SimpleX', value: 'ODELLXYZ', href: 'https://smp8.simplex.im/a#qxd9QGUzkwibfZO2yHl5JqHJFOjbtDjY_afQQj1krIE' },
];

const bitcoinToolClusters: ToolClusterData[] = [
  {
    name: 'Self-Custody',
    groups: [
      {
        title: 'Offline Hardware Signers',
        items: [
          { label: 'SeedSigner', href: 'https://seedsigner.com/', note: 'DIY' },
          { label: 'Trezor', href: 'https://trezor.io', note: 'VERSATILE' },
          { label: 'Frostsnap', href: 'https://frostsnap.com', note: 'MULTISIG' },
          { label: 'Bitkey', href: 'https://bitkey.world', note: 'EASY' },
          { label: 'Cupcake', href: 'https://cupcakewallet.com', note: 'CONVERT A PHONE' },
        ],
      },
      {
        title: 'Desktop Wallets',
        items: [
          { label: 'Sparrow Wallet', href: 'https://www.sparrowwallet.com/' },
          { label: 'Core', href: 'https://bitcoin.org/en/bitcoin-core/' },
        ],
      },
      {
        title: 'Self-Hosted Multisig',
        items: [
          { label: 'Sparrow Wallet', href: 'https://www.sparrowwallet.com/' },
          { label: 'Electrum', href: 'https://electrum.org/' },
          { label: 'Nunchuk', href: 'https://nunchuk.io/' },
        ],
      },
      {
        title: 'Hosted Multisig',
        items: [
          { label: 'Casa', href: 'https://keys.casa/' },
          { label: 'AnchorWatch', href: 'https://www.anchorwatch.com' },
          { label: 'Unchained Capital', href: 'https://unchained-capital.com/' },
        ],
      },
    ],
  },
  {
    name: 'Mobile & Spending',
    groups: [
      {
        title: 'Lightning & Ecash',
        items: [
          { label: 'Phoenix', href: 'https://phoenix.acinq.co/', note: 'CLOUD BACKUPS' },
          { label: 'Zeus', href: 'https://zeusln.app/', note: 'FULL LIGHTNING' },
          { label: 'Blixt Wallet', href: 'https://blixtwallet.github.io/', note: 'FULL LIGHTNING' },
          { label: 'Lexe', href: 'https://www.lexe.app', note: 'LIGHTNING ADDRESS' },
          { label: 'Cashu.me', href: 'https://cashu.me', note: 'WEB APP' },
        ],
      },
      {
        title: 'Hardware Companions',
        items: [
          { label: 'Bull Wallet', href: 'https://wallet.bullbitcoin.com' },
          { label: 'Cove', href: 'https://covebitcoinwallet.com' },
          { label: 'Cake Wallet', href: 'https://cakewallet.com' },
          { label: 'Nunchuk', href: 'https://nunchuk.io/' },
        ],
      },
    ],
  },
  {
    name: 'Verify',
    groups: [
      {
        title: 'Dedicated Nodes',
        items: [
          { label: 'Start9', href: 'https://start9.com/', note: 'PREBUILT / DIY' },
          { label: 'Umbrel', href: 'https://getumbrel.com/', note: 'DIY' },
        ],
      },
      {
        title: 'Explorers & Monitoring',
        items: [
          { label: 'Mempool.space', href: 'https://mempool.space/' },
          { label: 'Blockstream', href: 'https://blockstream.info/' },
          { label: 'Transaction Monitor', href: 'https://mempool.observer/monitor/' },
        ],
      },
    ],
  },
];

const otherToolClusters: ToolClusterData[] = [
  {
    name: 'Devices & OS',
    groups: [
      {
        title: 'Prebuilt Computers',
        items: [
          { label: 'Framework', href: 'https://frame.work' },
          { label: 'System76', href: 'https://system76.com/' },
        ],
      },
      {
        title: 'Desktop OS',
        items: [
          { label: 'Omarchy', href: 'https://omarchy.org' },
          { label: 'Tails', href: 'https://tails.boum.org/' },
        ],
      },
      {
        title: 'Mobile Phone',
        items: [
          { label: 'GrapheneOS', href: 'https://grapheneos.org/' },
        ],
      },
      {
        title: 'Browser',
        items: [
          { label: 'Firefox', href: 'https://www.mozilla.org/en-US/firefox/new/' },
          { label: 'Mullvad Browser', href: 'https://mullvad.net/en/browser' },
          { label: 'Tor', href: 'https://www.torproject.org/download/' },
          { label: 'Ungoogled Chromium', href: 'https://github.com/Eloston/ungoogled-chromium' },
          { label: 'Chromium', href: 'https://www.chromium.org/' },
        ],
      },
    ],
  },
  {
    name: 'Communication',
    groups: [
      {
        title: 'Messages',
        items: [
          { label: 'Signal', href: 'https://signal.org/en/' },
          { label: 'SimpleX', href: 'https://simplex.chat/' },
          { label: 'Threema', href: 'https://threema.ch/en' },
        ],
      },
      {
        title: 'Email',
        items: [
          { label: 'Proton', href: 'https://proton.me' },
          { label: 'Tuta', href: 'https://tutanota.com/' },
        ],
      },
      {
        title: 'Nostr',
        items: [
          { label: 'Wisp', href: 'https://wisp.mobile' },
          { label: 'Primal', href: 'https://primal.net' },
          { label: 'Nostur', href: 'https://nostur.com', note: 'IOS & MAC' },
          { label: 'Amethyst', href: 'https://www.amethyst.social', note: 'ANDROID' },
        ],
      },
    ],
  },
  {
    name: 'Privacy & Security',
    groups: [
      {
        title: 'Hosted VPN',
        items: [
          { label: 'Obscura', href: 'https://obscura.com' },
          { label: 'Mullvad', href: 'https://mullvad.net/en/' },
          { label: 'Proton', href: 'https://proton.me' },
        ],
      },
      {
        title: 'Password Manager',
        items: [
          { label: 'Proton', href: 'https://proton.me' },
          { label: 'Bitwarden', href: 'https://bitwarden.com/' },
          { label: 'KeePass', href: 'https://keepass.info/' },
        ],
      },
      {
        title: 'Two-Factor Auth',
        items: [
          { label: '2FAS', href: 'https://2fas.com' },
          { label: 'Aegis', href: 'https://getaegis.app/' },
        ],
      },
      {
        title: 'Share Files',
        items: [
          { label: 'Wormhole', href: 'https://wormhole.app' },
          { label: 'OnionShare', href: 'https://onionshare.org/' },
          { label: 'Proton', href: 'https://proton.me' },
        ],
      },
      {
        title: 'Notes & Tasks',
        items: [
          { label: 'Standard Notes', href: 'https://standardnotes.org/' },
          { label: 'Proton', href: 'https://proton.me' },
        ],
      },
    ],
  },
  {
    name: 'AI',
    groups: [
      {
        title: 'Hosted AI',
        items: [
          { label: 'Venice', href: 'https://venice.ai' },
          { label: 'Maple', href: 'https://maple.ai' },
          { label: 'PPQ', href: 'https://ppq.ai' },
          { label: 'Tinfoil', href: 'https://tinfoil.sh' },
        ],
      },
      {
        title: 'AI Harnesses',
        items: [
          { label: 'Hermes', href: 'https://hermesagent.com' },
          { label: 'Berd', href: 'https://berd.xyz' },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function ext(href: string) {
  if (href.startsWith('#') || href.startsWith('mailto:')) return {};
  return { target: '_blank' as const, rel: 'noreferrer' };
}

function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} {...ext(href)} className={cn('underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50', className)}>
      {children}
    </a>
  );
}

// ---------------------------------------------------------------------------
// Micro components
// ---------------------------------------------------------------------------

function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
      {title}
    </h2>
  );
}

function Divider() {
  return <hr className="border-t border-border" />;
}

function Pill({ href, label, note }: { href: string; label: string; note?: string }) {
  return (
    <a
      href={href}
      {...ext(href)}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2.5 py-1 text-sm text-foreground transition-colors hover:border-foreground/25 hover:bg-accent"
    >
      {label}
      {note ? (
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {note}
        </span>
      ) : null}
    </a>
  );
}

function ToolCluster({ cluster }: { cluster: ToolClusterData }) {
  return (
    <div className="space-y-2.5">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {cluster.name}
      </h3>
      <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
        {cluster.groups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <h4 className="shrink-0 text-sm font-medium text-foreground sm:w-44">
              {group.title}
            </h4>
            <div className="flex flex-1 flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Pill
                  key={`${group.title}-${item.label}`}
                  href={item.href}
                  label={item.label}
                  note={item.note}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonateQR() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src="https://citadeldispatch.com/donate.png"
      alt="Donation QR code"
      loading="lazy"
      onError={() => setFailed(true)}
      className="mx-auto w-full max-w-[200px] rounded-lg border border-border bg-white p-3"
    />
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

const Index = () => {
  const description =
    'CoFounder: OpenSats, Bitcoin Park. Founding Board: Finney Foundation, SimpleX Network Foundation. Signal: ODELL.42 · SimpleX: ODELLXYZ';

  useSeoMeta({
    title: 'ODELL',
    description,
    ogType: 'website',
    ogUrl: 'https://odell.xyz/',
    ogSiteName: 'ODELL',
    ogTitle: 'ODELL',
    ogDescription: description,
    ogImage: 'https://odell.xyz/og-image.png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'ODELL — CoFounder: OpenSats, Bitcoin Park. Founding Board: Finney Foundation, SimpleX Network Foundation. Signal: ODELL.42, SimpleX: ODELLXYZ, X: ODELLXYZ.',
    twitterCard: 'summary_large_image',
    twitterSite: '@ODELLXYZ',
    twitterCreator: '@ODELLXYZ',
    twitterTitle: 'ODELL',
    twitterDescription: description,
    twitterImage: 'https://odell.xyz/og-image.png',
    twitterImageAlt: 'ODELL — CoFounder: OpenSats, Bitcoin Park. Founding Board: Finney Foundation, SimpleX Network Foundation. Signal: ODELL.42, SimpleX: ODELLXYZ, X: ODELLXYZ.',
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
          <a href="#" className="text-lg font-semibold tracking-tight">ODELL</a>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <div className="space-y-10 md:space-y-14">

          {/* Hero */}
          <section className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">ODELL</h1>
            <div className="max-w-2xl space-y-3 text-lg leading-relaxed text-muted-foreground">
              <p>
                <span className="text-foreground">CoFounder</span>:{' '}
                <SmartLink href="https://opensats.org/" className="text-amber-400 decoration-amber-400/30 hover:decoration-amber-400/60">OpenSats</SmartLink>,{' '}
                <SmartLink href="https://bitcoinpark.com/">Bitcoin Park</SmartLink>.
              </p>
              <p>
                <span className="text-foreground">Founding Board</span>:{' '}
                 <SmartLink href="https://finneyfoundation.org">Finney Foundation</SmartLink>,{' '}
                <SmartLink href="https://simplexnetwork.org/consortium.html">SimpleX Network Foundation</SmartLink>.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 pt-2">
              <a
                href="https://citadelwire.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-amber-400"
              >
                news
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://x.com/odellxyz"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-amber-500/60 bg-card text-foreground ring-2 ring-amber-500/35 ring-offset-2 ring-offset-background transition-colors hover:border-amber-400 hover:bg-accent hover:ring-amber-400/50"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.967 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </div>
          </section>

          <Divider />

          {/* Contact */}
          <section className="space-y-6">
            <SectionHeading id="contact" title="Contact" />
            <div className="flex gap-px overflow-hidden rounded-lg border border-border bg-border">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...ext(item.href)}
                  className="group flex min-w-0 flex-1 flex-col items-center gap-1 bg-card px-2 py-3 text-center transition-colors hover:bg-accent sm:p-4"
                >
                  <span className={cn('text-xs', item.gold ? 'text-amber-500/70' : 'text-muted-foreground')}>{item.label}</span>
                  <span className={cn('w-full truncate text-xs font-medium sm:text-sm', item.gold ? 'text-amber-400' : 'text-foreground')}>{item.value}</span>
                </a>
              ))}
            </div>
          </section>

          <Divider />

          {/* Bitcoin Tools */}
          <section className="space-y-6">
            <SectionHeading id="tools" title="Bitcoin Tools" />
            <div className="space-y-6">
              {bitcoinToolClusters.map((cluster) => (
                <ToolCluster key={cluster.name} cluster={cluster} />
              ))}
            </div>
          </section>

          <Divider />

          {/* Other Tools */}
          <section className="space-y-6">
            <SectionHeading id="other-tools" title="Other Tools" />
            <div className="space-y-6">
              {otherToolClusters.map((cluster) => (
                <ToolCluster key={cluster.name} cluster={cluster} />
              ))}
            </div>
          </section>

          <Divider />

          {/* Donate */}
          <section className="space-y-6">
            <SectionHeading id="donate" title="Donate" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              I take pride in maintaining my independence. My voice cannot be bought. If you find my work helpful, sats are appreciated.
            </p>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <a
                href="https://pay.zaprite.com/pl_RYA8Fjr7xU"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                DONATE
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <DonateQR />
            </div>
          </section>

          <Divider />

          {/* Need some help */}
          <section className="space-y-4">
            <SectionHeading id="help" title="Need some help or guidance?" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Do not hesitate to reach out through my contact info <SmartLink href="#contact">above</SmartLink>.
            </p>
          </section>

          <Divider />

          {/* Liability */}
          <section className="space-y-4">
            <SectionHeading id="liability" title="Liability Disclosure" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              My content provides education as to general privacy and security practices when using Bitcoin. Should you choose to apply the practices described in linked content with bitcoin or any other digital asset you own now or may purchase in the future, you do so at your own risk and I shall in no event be liable for any financial loss suffered. Nothing shall be construed as providing consulting, financial advice or general advice as to securing any digital asset of value.
            </p>
          </section>

          <Divider />

          {/* Non Profit Disclosure */}
          <section className="space-y-4">
            <SectionHeading id="non-profit" title="Non Profit Disclosure" />
            <p className="text-sm leading-relaxed text-muted-foreground">
               I am a member of three non profit boards. OpenSats, Finney Foundation, and the SimpleX Network Foundation. It is volunteer work. I do not get paid.
            </p>
          </section>

          <Divider />

          {/* Investment Disclosure */}
          <section className="space-y-4">
            <SectionHeading id="investment" title="Investment Disclosure" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              I was a managing partner at Ten31. You can find a full list of <SmartLink href="https://ten31.xyz">the portfolio on the website</SmartLink>.
            </p>
          </section>

          <Divider />

          {/* Canary */}
          <section className="space-y-4">
            <SectionHeading id="canary" title="Canary" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              If this section disappears then something is wrong that I cannot disclose.
            </p>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Index;
