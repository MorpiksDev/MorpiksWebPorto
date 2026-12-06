import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service | PosApp - Morpiks",
  description: "Terms for using the PosApp - Morpiks cashier app.",
  alternates: { canonical: "/posapp/terms" },
};

const terms: [string, string][] = [
  [
    "1. The app",
    "PosApp - Morpiks is a cashier (point-of-sale) app for small businesses on Android and Windows, made by Morpiks Solutions. By installing or using it you agree to these terms.",
  ],
  [
    "2. Licence and trial",
    "A licence is a one-time purchase for a number of device slots and is tied to the owner's Google account. A free trial lasts 14 days, once per Google account and device; after it ends the app becomes read-only until a licence is entered. Licences are for your own business and may not be resold without our written permission.",
  ],
  [
    "3. Your data",
    "Your store data belongs to you and is stored on your device and, if you turn it on, in your own Google Drive. You are responsible for the data you enter, for keeping backups, and for following the laws that apply to your business, including tax and consumer rules. See our Privacy Policy.",
  ],
  [
    "4. Acceptable use",
    "Do not use the app for unlawful purposes, and do not try to bypass the licence check, reverse engineer the licence system, or interfere with our servers.",
  ],
  [
    "5. Updates and availability",
    "We may release updates that add, change or remove features. Selling works offline, but sign-in, licence activation, backup and updates need an internet connection and may be unavailable at times.",
  ],
  [
    "6. No warranty and liability",
    "The app is provided \"as is\". To the extent the law allows, Morpiks is not liable for indirect losses, lost profits or lost data. Our total liability is limited to the amount you paid for the licence.",
  ],
  [
    "7. Changes and law",
    "We may update these terms; the effective date above will change. These terms are governed by the laws of the Republic of Indonesia.",
  ],
];

export default function Terms() {
  return (
    <article className="text-graphite">
      <h1 className="pt-8 font-brand text-3xl font-extrabold text-obsidian sm:text-4xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-steel">PosApp - Morpiks · Effective 6 December 2026</p>
      {terms.map(([title, text]) => (
        <section key={title} className="mt-8">
          <h2 className="text-xl font-semibold text-obsidian">{title}</h2>
          <p className="mt-3 leading-relaxed">{text}</p>
        </section>
      ))}
      <p className="mt-8 leading-relaxed">
        Contact: {COMPANY.name}, {COMPANY.location} ·{" "}
        <a href={`mailto:${COMPANY.email}`} className="text-obsidian underline">
          {COMPANY.email}
        </a>
      </p>
      <p className="mt-10">
        <Link href="/posapp" className="text-obsidian underline">
          ← Back to PosApp - Morpiks
        </Link>
      </p>
    </article>
  );
}
