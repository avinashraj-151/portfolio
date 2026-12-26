import { email, pageMeta } from "@/lib/site"
import Shell from "../Shell"
import s from "../snapfold.module.css"

export const metadata = pageMeta({ title: "SnapFold privacy policy: nothing is uploaded", description: "The privacy policy of SnapFold, the photo to PDF app for Android. Scans stay on your phone: nothing is collected, uploaded or sold.", path: "/snapfold/privacy", image: "/snapfold/feature-graphic.png" })
export const viewport = { themeColor: "#45dff8" }

export default function PrivacyPage() {
  return (
    <Shell>
      <article id="main" className={s.policy}>
        <h1>SnapFold Privacy Policy</h1>
        <p className={s.date}>Effective date and last updated: August 29, 2026</p>
        <p>Thank you for choosing SnapFold (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). SnapFold is designed as an offline-first document scanning and PDF conversion tool. We are committed to protecting your privacy. This Privacy Policy explains how our application handles your information.</p>

        <h2>1. Information Collection and Use</h2>
        <p>SnapFold does not collect, transmit, store, or sell any personal data.</p>
        <ul>
          <li><strong>No Account Required:</strong> You do not need to register, create an account, or provide personal details (such as name, email, or phone number) to use SnapFold.</li>
          <li><strong>Local On-Device Processing:</strong> All document scanning, image editing, and PDF compilation are executed entirely on your local device. Your files and photos never leave your device and are never uploaded to any external server or cloud database.</li>
        </ul>

        <h2>2. Device Permissions</h2>
        <p>To provide core document management features, SnapFold requests the following device permissions:</p>
        <ul>
          <li><strong>Camera Permission</strong> (android.permission.CAMERA / NSCameraUsageDescription): Used solely to allow you to take photos of documents to convert them into PDF files.</li>
          <li><strong>Storage / Media Library Permission</strong> (READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE / NSPhotoLibraryUsageDescription): Used solely to let you select photos from your gallery and to save your generated PDF files to your device storage.</li>
          <li><strong>Haptic / Vibration Permission:</strong> Used to provide tactile feedback for in-app button presses and shutter interactions.</li>
        </ul>

        <h2>3. Third-Party Services and Analytics</h2>
        <ul>
          <li><strong>No Third-Party Tracking:</strong> SnapFold does not include any third-party tracking, profiling, or telemetry SDKs (such as Firebase Analytics, Google Analytics, or Facebook Pixel).</li>
          <li><strong>No Advertisements:</strong> We do not display third-party advertisements or integrate ad tracking SDKs.</li>
          <li><strong>App Store Reviews:</strong> SnapFold may utilize standard system in-app review APIs provided by Google Play or Apple App Store. These APIs do not expose your personal data to us.</li>
        </ul>

        <h2>4. Data Sharing and Transfer</h2>
        <p>Because SnapFold does not collect or store data on remote servers:</p>
        <ul>
          <li>We do not share, sell, rent, or trade your data with any third parties.</li>
          <li>When you use the &ldquo;Share&rdquo; feature inside SnapFold, your PDF is transferred strictly via your operating system&rsquo;s native share dialog to the destination app you choose.</li>
        </ul>

        <h2>5. Data Retention and Deletion</h2>
        <p>All documents created using SnapFold remain exclusively on your device. You have full control over your data:</p>
        <ul>
          <li>You can delete any saved document or preview directly inside the app.</li>
          <li>Uninstalling the application or clearing app data will permanently remove all files stored within the app&rsquo;s local directory.</li>
        </ul>

        <h2>6. Children&rsquo;s Privacy</h2>
        <p>SnapFold does not knowingly collect any personally identifiable information from children under the age of 13. Since no personal data is collected from any user, our app complies with COPPA and global child privacy regulations.</p>

        <h2>7. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy from time to time. Any updates will be posted on this page with a revised &ldquo;Last Updated&rdquo; date.</p>

        <h2>8. Contact Us</h2>
        <p>If you have any questions or suggestions regarding this Privacy Policy, please contact us at:</p>
        <ul><li>Email: <a href={`mailto:${email}?subject=SnapFold%20privacy`}>{email}</a></li><li>App Name: SnapFold</li></ul>
      </article>
    </Shell>
  )
}
