import type { Metadata } from "next"

// Every route needs its own layout.tsx, or it inherits the root's title.
const OG_IMAGE = "https://cdn.shopify.com/s/files/1/0651/8299/0379/files/woodshed-01-hero-woodshed-badges.png?width=1200"
const TITLE = "6 Reasons People Who Heat With Wood Are Ditching The Hatchet And Making Kindling With This Steel Ring Instead"
const DESCRIPTION = "The ring holds the stick, the blade stays still and you swing a hammer. $81 off, free 1 year warranty, 30 days to decide, free US shipping."

export const metadata: Metadata = {
  title: `${TITLE} | Field & Harvest Co.`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: "https://explore.fieldandharvestco.com/ditching-the-hatchet",
    images: [{ url: OG_IMAGE, alt: "The Woodshed Kindling Splitter on a stump with a split standing in the ring" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
