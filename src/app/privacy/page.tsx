/**
 * privacy/page.tsx
 * 
 * Privacy Policy page for Claude Code Countdown.
 * Compliant with A2P 10DLC requirements for SMS messaging services.
 * Update when: changing data collection practices, SMS messaging, or third-party integrations.
 */

import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy - Claude Code Countdown',
  description: 'Privacy Policy for Claude Code Countdown SMS notification service.',
};

export default function PrivacyPolicy() {
  const lastUpdated = 'February 1, 2026';
  const contactEmail = 'privacy@claudecodecountdown.com';

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <header className="mb-10">
          <Link 
            href="/" 
            className="text-muted-foreground hover:text-foreground text-sm mb-4 inline-block"
          >
            ← Back to Claude Code Countdown
          </Link>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
        </header>

        {/* Content */}
        <div className="prose prose-invert max-w-none space-y-8">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="text-foreground/90 leading-relaxed">
              Claude Code Countdown (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website 
              claudecodecountdown.com (the &quot;Service&quot;). This Privacy Policy explains how we 
              collect, use, protect, and handle your personal information, specifically your 
              mobile phone number, when you use our SMS notification service.
            </p>
            <p className="text-foreground/90 leading-relaxed mt-4">
              By using our Service and providing your phone number for SMS notifications, you 
              consent to the practices described in this Privacy Policy.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
            <p className="text-foreground/90 leading-relaxed">
              We collect limited information necessary to provide our SMS notification service:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>
                <strong>Mobile Phone Number:</strong> When you opt-in to receive SMS notifications, 
                we collect your mobile phone number in E.164 format (e.g., +1234567890).
              </li>
              <li>
                <strong>Scheduled Time:</strong> The countdown target time you set for your 
                notifications.
              </li>
              <li>
                <strong>Timezone Information:</strong> Your browser&apos;s timezone to format 
                notification messages appropriately.
              </li>
            </ul>
            <p className="text-foreground/90 leading-relaxed mt-4">
              We do <strong>not</strong> collect names, email addresses, payment information, 
              location data, or any other personal information beyond what is listed above.
            </p>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
            <p className="text-foreground/90 leading-relaxed">
              Your mobile phone number is used <strong>solely</strong> for the following purposes:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>
                To send you scheduled SMS notifications about your Claude Code access 
                restoration time (up to 2 messages per countdown: a 5-minute warning and 
                an access restored notification).
              </li>
              <li>
                To deliver the service you explicitly requested by entering your phone 
                number and starting the countdown.
              </li>
            </ul>
            <p className="text-foreground/90 leading-relaxed mt-4">
              We will <strong>never</strong> use your phone number for marketing, promotional 
              messages, or any purpose other than the countdown notifications you requested.
            </p>
          </section>

          {/* Mobile Information Sharing - Critical for A2P 10DLC */}
          <section className="bg-secondary/50 p-6 rounded-lg border border-border">
            <h2 className="text-2xl font-semibold mb-4">Mobile Information Sharing Policy</h2>
            <p className="text-foreground/90 leading-relaxed font-medium">
              We do NOT share, sell, rent, trade, or distribute your mobile phone number or 
              any mobile information with third parties or affiliates for marketing or 
              promotional purposes.
            </p>
            <p className="text-foreground/90 leading-relaxed mt-4">
              Your mobile information is only shared with our SMS delivery provider (Twilio) 
              solely for the purpose of delivering the notifications you requested. Twilio 
              processes this information under their own privacy policy and data processing 
              agreements, and only to transmit your requested messages.
            </p>
            <p className="text-foreground/90 leading-relaxed mt-4">
              We do not share your mobile information with any other third parties, affiliates, 
              partners, or advertisers for any reason.
            </p>
          </section>

          {/* SMS Terms and Consent */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">SMS Terms and Consent</h2>
            <p className="text-foreground/90 leading-relaxed">
              By providing your phone number and clicking &quot;Start Countdown,&quot; you expressly 
              consent to receive SMS text messages from Claude Code Countdown regarding your 
              countdown timer.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>
                <strong>Message Frequency:</strong> You will receive up to 2 messages per 
                countdown (one 5-minute warning, one at access time). This is a one-time 
                notification service, not a recurring subscription.
              </li>
              <li>
                <strong>Message and Data Rates:</strong> Standard message and data rates may 
                apply depending on your mobile carrier and plan.
              </li>
              <li>
                <strong>Opt-Out:</strong> You may opt-out at any time by not submitting your 
                phone number, by refreshing the page before starting a countdown, or by 
                replying STOP to any message received. Once a countdown is started, scheduled 
                messages cannot be cancelled, but you will receive no further messages after 
                the scheduled notifications are delivered.
              </li>
              <li>
                <strong>Help:</strong> For assistance, reply HELP to any message or contact 
                us at {contactEmail}.
              </li>
            </ul>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
            <p className="text-foreground/90 leading-relaxed">
              We do not permanently store your phone number in our systems. Your phone number 
              is transmitted directly to Twilio for message scheduling and is not retained in 
              our databases after the API request is complete.
            </p>
            <p className="text-foreground/90 leading-relaxed mt-4">
              Twilio may retain message logs in accordance with their data retention policies 
              and legal requirements. Please refer to{' '}
              <a 
                href="https://www.twilio.com/legal/privacy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary underline hover:text-primary/80"
              >
                Twilio&apos;s Privacy Policy
              </a>{' '}
              for more information.
            </p>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
            <p className="text-foreground/90 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your 
              information:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>All data transmission is encrypted using HTTPS/TLS.</li>
              <li>Phone numbers are validated before processing.</li>
              <li>We use Twilio&apos;s secure API for message delivery.</li>
              <li>No persistent storage of phone numbers on our servers.</li>
            </ul>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Children&apos;s Privacy</h2>
            <p className="text-foreground/90 leading-relaxed">
              Our Service is not directed to individuals under the age of 13. We do not 
              knowingly collect personal information from children under 13. If you are a 
              parent or guardian and believe your child has provided us with personal 
              information, please contact us at {contactEmail}.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
            <p className="text-foreground/90 leading-relaxed">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>
                <strong>Right to Access:</strong> You may request information about how your 
                data is processed.
              </li>
              <li>
                <strong>Right to Deletion:</strong> Since we do not permanently store your 
                phone number, there is no persistent data to delete from our systems.
              </li>
              <li>
                <strong>Right to Opt-Out:</strong> You may opt-out of SMS messages at any 
                time by replying STOP.
              </li>
            </ul>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-Party Services</h2>
            <p className="text-foreground/90 leading-relaxed">
              Our Service uses the following third-party service:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>
                <strong>Twilio:</strong> We use Twilio to deliver SMS messages. Twilio 
                processes your phone number solely to deliver the messages you requested. 
                Twilio&apos;s privacy policy is available at{' '}
                <a 
                  href="https://www.twilio.com/legal/privacy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80"
                >
                  https://www.twilio.com/legal/privacy
                </a>.
              </li>
            </ul>
          </section>

          {/* Changes to This Policy */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Changes to This Privacy Policy</h2>
            <p className="text-foreground/90 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any 
              changes by posting the new Privacy Policy on this page and updating the 
              &quot;Last updated&quot; date.
            </p>
            <p className="text-foreground/90 leading-relaxed mt-4">
              Your continued use of the Service after any changes indicates your acceptance 
              of the updated Privacy Policy.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="text-foreground/90 leading-relaxed">
              If you have any questions about this Privacy Policy or our data practices, 
              please contact us:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>
                <strong>Email:</strong>{' '}
                <a 
                  href={`mailto:${contactEmail}`}
                  className="text-primary underline hover:text-primary/80"
                >
                  {contactEmail}
                </a>
              </li>
              <li>
                <strong>Website:</strong>{' '}
                <a 
                  href="https://claudecodecountdown.com"
                  className="text-primary underline hover:text-primary/80"
                >
                  claudecodecountdown.com
                </a>
              </li>
            </ul>
          </section>

        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Claude Code Countdown. All rights reserved.
          </p>
          <p className="mt-2">
            <Link href="/" className="underline hover:text-foreground">Home</Link>
            {' · '}
            <Link href="/terms" className="underline hover:text-foreground">Terms of Service</Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
