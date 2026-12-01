import React from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Lock, Eye, Database, Mail, Phone, Smartphone, Trash2 } from "lucide-react";

export default function PrivacyPolicy() {
  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              <Shield size={16} />
              Privacy Policy
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Your Privacy Matters
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none dark:prose-invert">

            {/* Introduction */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Eye size={24} className="text-primary" />
                Introduction
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At 8bitdev (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), we are committed to protecting your privacy and personal information.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile
                applications published on the <strong>Google Play Store</strong>, visit our website <strong>https://8bitsdev.online</strong>,
                or use our related services. By installing or using our apps or services, you agree to the practices described in this policy.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Database size={24} className="text-primary" />
                Information We Collect
              </h2>

              <h3 className="text-xl font-semibold text-foreground mb-3">Personal &amp; Account Information</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                <li>Name and contact information (email address, phone number) when voluntarily provided</li>
                <li>Account credentials or profile details (if an app requires registration or sign-in)</li>
                <li>Project requirements, support inquiries, and communication preferences</li>
                <li>Purchase and transaction metadata (payments are processed securely via Google Play Billing or third-party payment providers; we do not store full payment card details)</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3">Device, App &amp; Technical Information</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                <li>Device model, operating system version, language, and app version</li>
                <li>Unique device identifiers and Advertising ID (AAID) where applicable</li>
                <li>Crash logs, performance diagnostics, and anonymized app usage analytics</li>
                <li>IP address, browser type, and cookies/similar technologies on our website</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3">Device Permissions</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our mobile applications may request optional device permissions (such as Internet access, Camera, Storage/Media,
                Location, or Notifications) strictly to provide core app functionality. Permissions are only accessed with your
                explicit consent and can be revoked at any time in your Android device settings.
              </p>
            </div>

            {/* How We Use Information */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Lock size={24} className="text-primary" />
                How We Use Your Information
              </h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>To operate, maintain, and improve our mobile applications and development services</li>
                <li>To provide customer support and respond to your inquiries or bug reports</li>
                <li>To monitor app stability, fix crashes, and analyze usage trends</li>
                <li>To display relevant content or advertisements (where applicable and permitted)</li>
                <li>To prevent fraud, abuse, and security incidents</li>
                <li>To comply with applicable legal obligations and Google Play policies</li>
              </ul>
            </div>

            {/* Third-Party Services & SDKs */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Smartphone size={24} className="text-primary" />
                Third-Party Services &amp; SDKs
              </h2>
              <p className="text-muted-foreground mb-4">
                Our Android applications and website may integrate trusted third-party services that collect information used to
                identify you or analyze app performance. These providers operate under their own privacy policies:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  <strong>Google Play Services &amp; Google Play Billing</strong> —{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Google Privacy Policy
                  </a>
                </li>
                <li>
                  <strong>Firebase (Analytics / Crashlytics)</strong> —{" "}
                  <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Firebase Privacy Information
                  </a>
                </li>
                <li>
                  <strong>Google AdMob</strong> (for ad-supported apps) —{" "}
                  <a href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    How Google uses data from apps
                  </a>
                </li>
              </ul>
              <p className="text-muted-foreground mt-4">
                You can opt out of personalized advertising on Android via <strong>Settings &gt; Google &gt; Ads</strong> (Reset or Delete Advertising ID).
              </p>
            </div>

            {/* Information Sharing */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Information Sharing</h2>
              <p className="text-muted-foreground mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>With your explicit consent</li>
                <li>With trusted service providers (such as cloud hosting, analytics, or crash-reporting providers) bound by confidentiality obligations</li>
                <li>To comply with legal requirements, court orders, or law enforcement requests</li>
                <li>To protect the rights, safety, and security of our users and 8bitdev</li>
              </ul>
            </div>

            {/* Data Security & Retention */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Data Security &amp; Retention</h2>
              <p className="text-muted-foreground mb-4">
                All data transmitted between our apps, website, and servers is encrypted in transit using industry-standard HTTPS/TLS.
                We implement appropriate technical and organizational safeguards to protect your data against unauthorized access,
                alteration, disclosure, or destruction.
              </p>
              <p className="text-muted-foreground">
                We retain personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy,
                provide our services, or comply with legal obligations.
              </p>
            </div>

            {/* Data Deletion & Your Rights */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Trash2 size={24} className="text-primary" />
                Your Rights &amp; Data Deletion
              </h2>
              <p className="text-muted-foreground mb-4">Depending on your jurisdiction, you have the right to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
                <li>Access a copy of the personal information we hold about you</li>
                <li>Correct inaccurate or incomplete information</li>
                <li>Request deletion of your account and associated personal data</li>
                <li>Object to or restrict certain processing of your data</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="text-muted-foreground">
                <strong>How to Request Account or Data Deletion:</strong> You can request deletion of your account and personal data
                at any time by using the in-app deletion option (where available) or by emailing{" "}
                <a href="mailto:admin@8bitsdev.click?subject=Data%20Deletion%20Request" className="text-primary hover:underline">
                  admin@8bitsdev.click
                </a>{" "}
                with the subject <em>&quot;Data Deletion Request&quot;</em> and your app/account details. We will process verified requests within 30 days.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Children&apos;s Privacy</h2>
              <p className="text-muted-foreground">
                Our applications and services are not directed to children under the age of 13 (or the minimum age required in your
                jurisdiction), and we do not knowingly collect personal information from children. If you believe a child has provided
                us with personal data, please contact us immediately so we can delete it.
              </p>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Cookies and Tracking</h2>
              <p className="text-muted-foreground">
                On our website, we use cookies and similar technologies to enhance your browsing experience, analyze website traffic,
                and remember preferences. You can control or disable cookies through your browser settings.
              </p>
            </div>

            {/* Contact Information */}
            <div className="mb-12 bg-slate-50 dark:bg-slate-900 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Mail size={24} className="text-primary" />
                Contact Us
              </h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy, our Google Play apps, or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-muted-foreground">
                <p className="font-semibold text-foreground">8bitdev</p>
                <p className="flex items-center gap-2">
                  <Mail size={16} />
                  Email: <a href="mailto:admin@8bitsdev.click" className="text-primary hover:underline">admin@8bitsdev.click</a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} />
                  Phone: <a href="tel:+918521080076" className="text-primary hover:underline">+91 8521080076</a>
                </p>
              </div>
            </div>

            {/* Updates */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Policy Updates</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time to reflect changes in our apps, services, or legal requirements.
                Any updates will be posted on this page with an updated &quot;Last updated&quot; date.
              </p>
            </div>

          </div>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link 
                to="/" 
                className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all"
              >
                ← Back to Home
              </Link>
              <Link 
                to="/terms-conditions" 
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
              >
                View Terms &amp; Conditions →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
