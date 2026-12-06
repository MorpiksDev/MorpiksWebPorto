import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/content";

export const metadata: Metadata = {
  title: "PosApp - Morpiks | Offline cashier app for Indonesian small businesses",
  description:
    "PosApp - Morpiks is an offline-first point-of-sale app for warung, agen/grosir, electronics stores and restaurants, on Android and Windows.",
  alternates: { canonical: "/posapp" },
};

const features = [
  ["Works offline", "Selling, stock, expenses and reports all run on the device, with no internet needed."],
  ["Four kinds of store", "Warung, agen/grosir (multi-unit and tiered prices), electronics (IMEI/serial and warranty) and restaurants (modifiers, dine-in/takeaway)."],
  ["Fast cashier", "Barcode scanning with a scanner or the camera, drafts, cash/QRIS/transfer payments, thermal receipts and WhatsApp receipts."],
  ["Stock you can trust", "Stock ledger, moving-average cost, purchase orders, stock opname, expiry dates and low-stock alerts."],
  ["Owner reports", "Profit and loss, best sellers, sales per cashier and payment method, stock value, plus Excel export."],
  ["Backup to your own Google Drive", "Optional: the owner's data is mirrored to Google Sheets and backed up in the owner's own Google Drive."],
];

export default function PosAppHome() {
  return (
    <article className="text-graphite">
      <section className="pb-10 pt-8">
        <p className="text-sm uppercase tracking-[0.16em] text-steel">An app by Morpiks Solutions</p>
        <h1 className="mt-3 font-brand text-4xl font-extrabold text-obsidian sm:text-5xl">PosApp - Morpiks</h1>
        <p className="mt-5 text-lg leading-relaxed">
          An offline-first cashier (point-of-sale) app for Indonesian small and medium businesses (UMKM). It runs on
          Windows PCs, Android tablets and Android phones, and keeps selling even when the internet is down.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {features.map(([title, text]) => (
          <div key={title} className="rounded-2xl bg-mist/40 p-5">
            <h2 className="font-semibold text-obsidian">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed">{text}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-obsidian">How PosApp - Morpiks uses your Google account</h2>
        <p className="mt-4 leading-relaxed">
          The store owner signs in with Google. The app asks only for your basic profile (name, email address) and{" "}
          <strong>access to the files the app creates or that you choose</strong> in Google Drive. It cannot see any
          other file in your Drive.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
          <li>Your Google account identifies the owner and activates the app licence or free trial.</li>
          <li>
            The app creates its own folder in your Google Drive for a readable copy of your store data in Google Sheets
            and for backup files, so you can restore your store on a new device.
          </li>
          <li>When you import products, you pick a Google Sheet yourself, and the app reads only that file.</li>
          <li>Your store data goes straight from your device to your own Google account. Morpiks never receives it.</li>
        </ul>
        <p className="mt-4 leading-relaxed">
          Read the full <Link href="/posapp/privacy" className="font-semibold text-obsidian underline">Privacy Policy</Link>{" "}
          and <Link href="/posapp/terms" className="font-semibold text-obsidian underline">Terms of Service</Link>.
        </p>
      </section>

      <section className="mt-12 rounded-2xl bg-mist/40 p-6" lang="id">
        <h2 className="text-xl font-semibold text-obsidian">Bahasa Indonesia</h2>
        <p className="mt-3 leading-relaxed">
          <strong>PosApp - Morpiks</strong> adalah aplikasi kasir untuk UMKM (warung, agen/grosir, toko elektronik dan
          rumah makan) yang tetap jalan tanpa internet, di Windows dan Android. Login Google dipakai untuk mengaktifkan
          lisensi atau masa coba, serta untuk menyimpan cadangan data toko di Google Drive milik Anda sendiri. Aplikasi
          hanya bisa membuka file yang dibuatnya sendiri atau yang Anda pilih. Data toko tidak pernah dikirim ke Morpiks.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-obsidian">Contact</h2>
        <p className="mt-3 leading-relaxed">
          {COMPANY.name}, {COMPANY.location}
          <br />
          Email:{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-obsidian underline">
            {COMPANY.email}
          </a>{" "}
          · WhatsApp:{" "}
          <a href={COMPANY.whatsappHref} className="text-obsidian underline">
            {COMPANY.whatsappDisplay}
          </a>
        </p>
      </section>
    </article>
  );
}
