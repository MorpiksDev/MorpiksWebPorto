import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy | PosApp - Morpiks",
  description: "How PosApp - Morpiks handles store data and Google user data.",
  alternates: { canonical: "/posapp/privacy" },
};

const USER_DATA_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-obsidian">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <article className="text-graphite">
      <h1 className="pt-8 font-brand text-3xl font-extrabold text-obsidian sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-steel">PosApp - Morpiks · Effective 6 December 2026</p>

      <p className="mt-6 leading-relaxed">
        This policy explains what data the <strong>PosApp - Morpiks</strong> app (&ldquo;the app&rdquo;) uses, why, and
        where it is kept. The app is made by {COMPANY.name} (&ldquo;Morpiks&rdquo;, &ldquo;we&rdquo;), {COMPANY.location}.
        It is a cashier (point-of-sale) app for small businesses on Android and Windows.
      </p>

      <Section title="1. Your store data stays on your device">
        <p>
          Products, prices, stock, sales, receipts, customers, suppliers, expenses, photos and user accounts are stored
          in a database on the device where the app is installed. Cashier PINs are stored only as one-way hashes.
          Morpiks does not receive, read or store this data on its servers.
        </p>
        <p>
          You decide what customer data to enter (for example a name or WhatsApp number). You are responsible for
          having your customers&rsquo; permission to keep it.
        </p>
      </Section>

      <Section title="2. Google user data the app uses">
        <p>When the store owner signs in with Google, the app requests only these permissions:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Basic profile and email</strong> (<code>openid</code>, <code>email</code>, <code>profile</code>):
            your Google account ID, email address and name.
          </li>
          <li>
            <strong>Google Drive files used with this app</strong> (<code>drive.file</code>): access only to files and
            folders the app creates, and to files you choose yourself in the Google file picker. The app cannot see,
            list or change any other file in your Google Drive.
          </li>
        </ul>
      </Section>

      <Section title="3. How the app uses Google user data">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Licence and trial.</strong> Your Google account ID and email address are sent to the Morpiks licence
            server, together with a device identifier, the app version, and any licence or trial code you enter. We use
            them only to activate, check and manage your licence or free trial, and to stop one trial from being used
            more than once.
          </li>
          <li>
            <strong>Backup and Google Sheets copy.</strong> The app creates a folder named &ldquo;PosApp - &lt;store
            name&gt;&rdquo; in your Google Drive. In it, it keeps a readable copy of your store data in Google Sheets,
            backup files of the store database, and product, receipt and expense photos. These files go directly from
            your device to your Google account. Morpiks never receives them.
          </li>
          <li>
            <strong>Restore.</strong> When you set up the app on a new device, it reads the backup files it created in
            your Drive so you can restore your store.
          </li>
          <li>
            <strong>Import.</strong> When you import products, customers or suppliers from a Google Sheet, you pick the
            file in the Google file picker, and the app reads only that file.
          </li>
        </ul>
        <p>
          We do not sell Google user data. We do not use it for advertising, and we do not use it to develop, improve or
          train generalised AI or machine-learning models. People at Morpiks do not read your Google data unless you ask
          us for help and give your permission, or the law requires it.
        </p>
        <p>
          PosApp - Morpiks&rsquo;s use and transfer to any other app of information received from Google APIs will
          adhere to the{" "}
          <a href={USER_DATA_POLICY} className="text-obsidian underline">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </Section>

      <Section title="4. Other data and permissions">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Update check.</strong> When online, the app asks the Morpiks update server whether a newer version
            exists, sending the app version and platform.
          </li>
          <li>
            <strong>Camera</strong> to scan barcodes and take product, receipt and expense photos. <strong>Bluetooth
            and USB</strong> to print to receipt printers. <strong>Files</strong> to import and export spreadsheets
            and PDFs you choose.
          </li>
          <li>
            <strong>WhatsApp receipts.</strong> When the cashier sends a receipt by WhatsApp, the app opens WhatsApp with
            the receipt text and the customer&rsquo;s number. The message is sent by WhatsApp, not by Morpiks.
          </li>
          <li>The app contains no advertising and no third-party analytics or tracking.</li>
        </ul>
      </Section>

      <Section title="5. Storage, security and retention">
        <p>
          Google sign-in tokens are kept in the operating system&rsquo;s secure storage (Android Keystore or Windows
          Credential Manager). All connections to Google and to Morpiks servers use HTTPS.
        </p>
        <p>
          Licence records (Google account ID, email, device identifiers, codes and activation dates) are kept while your
          licence or trial is in use and afterwards as needed to manage licences. If you ask us to delete them, we will.
          The only exception is a one-way hashed record of the Google account ID and device identifier, which we keep
          solely so the free trial cannot be used again.
        </p>
      </Section>

      <Section title="6. Your choices">
        <ul className="list-disc space-y-2 pl-6">
          <li>You can use the app&rsquo;s offline demo mode without signing in.</li>
          <li>
            You can remove the app&rsquo;s access to your Google account at any time at{" "}
            <a href="https://myaccount.google.com/permissions" className="text-obsidian underline">
              myaccount.google.com/permissions
            </a>
            . The files already in your Drive stay yours; you can delete them in Google Drive.
          </li>
          <li>Uninstalling the app deletes the store data on that device. Make a backup first if you need it.</li>
          <li>
            To see or delete your licence records, email{" "}
            <a href={`mailto:${COMPANY.email}`} className="text-obsidian underline">
              {COMPANY.email}
            </a>
            .
          </li>
        </ul>
      </Section>

      <Section title="7. Children">
        <p>The app is a business tool and is not directed at children under 13.</p>
      </Section>

      <Section title="8. Changes and contact">
        <p>
          If we change this policy, we will update it on this page and change the effective date above. Questions:{" "}
          {COMPANY.name}, {COMPANY.location} ·{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-obsidian underline">
            {COMPANY.email}
          </a>{" "}
          · WhatsApp{" "}
          <a href={COMPANY.whatsappHref} className="text-obsidian underline">
            {COMPANY.whatsappDisplay}
          </a>
          .
        </p>
      </Section>

      <section className="mt-12 rounded-2xl bg-mist/40 p-6" lang="id">
        <h2 className="text-xl font-semibold text-obsidian">Ringkasan dalam Bahasa Indonesia</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>Data toko (produk, stok, penjualan, pelanggan, pengeluaran) disimpan di perangkat Anda. Morpiks tidak menerimanya.</li>
          <li>
            Login Google hanya meminta nama, email, dan akses ke file yang dibuat aplikasi atau yang Anda pilih sendiri di
            Google Drive. Aplikasi tidak bisa melihat file lain.
          </li>
          <li>
            ID akun Google, email, dan ID perangkat dikirim ke server lisensi Morpiks hanya untuk mengaktifkan dan
            mengelola lisensi atau masa coba.
          </li>
          <li>Cadangan dan salinan Google Sheets dikirim langsung ke Google Drive milik Anda.</li>
          <li>Data Google tidak dijual, tidak dipakai untuk iklan, dan tidak dipakai untuk melatih AI.</li>
          <li>
            Cabut akses kapan saja di myaccount.google.com/permissions. Minta hapus data lisensi lewat {COMPANY.email}.
          </li>
        </ul>
        <p className="mt-3 text-sm text-steel">Jika ada perbedaan, versi bahasa Inggris di atas yang berlaku.</p>
      </section>

      <p className="mt-10">
        <Link href="/posapp" className="text-obsidian underline">
          ← Back to PosApp - Morpiks
        </Link>
      </p>
    </article>
  );
}
