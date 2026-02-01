/**
 * terms/page.tsx
 * 
 * Terms of Service page for Claude Code Countdown.
 * Includes SMS-specific terms required for A2P 10DLC compliance.
 * Update when: changing service terms, SMS messaging, or adding new features.
 */

import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service - Claude Code Countdown',
  description: 'Terms of Service for Claude Code Countdown SMS notification service.',
};

export default function TermsOfService() {
  const lastUpdated = 'February 1, 2026';
  const contactEmail = 'support@claudecodecountdown.com';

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
            Terms of Service
          </h1>
          <p className="text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
        </header>

        {/* Content */}
        <div className="prose prose-invert max-w-none space-y-8">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Agreement to Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              By accessing or using Claude Code Countdown (&quot;Service&quot;), operated at 
              claudecodecountdown.com, you agree to be bound by these Terms of Service 
              (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the Service.
            </p>
          </section>

          {/* Service Description */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Service Description</h2>
            <p className="text-foreground/90 leading-relaxed">
              Claude Code Countdown is a free utility that provides:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>A countdown timer to track when Claude Code access is restored</li>
              <li>Optional SMS notifications to alert you when your access is about to be restored</li>
            </ul>
            <p className="text-foreground/90 leading-relaxed mt-4">
              The Service is provided &quot;as is&quot; without warranties of any kind. We make no 
              guarantees about the accuracy of countdown timers or the delivery of SMS messages.
            </p>
          </section>

          {/* SMS Terms - Critical for A2P 10DLC */}
          <section className="bg-secondary/50 p-6 rounded-lg border border-border">
            <h2 className="text-2xl font-semibold mb-4">SMS Notification Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              By providing your mobile phone number and initiating a countdown, you agree to 
              the following SMS terms:
            </p>
            
            <h3 className="text-xl font-medium mt-6 mb-3">Consent</h3>
            <p className="text-foreground/90 leading-relaxed">
              By entering your phone number and clicking &quot;Start Countdown,&quot; you expressly 
              consent to receive automated SMS text messages from Claude Code Countdown at 
              the phone number you provided. Your consent is not a condition of purchase or 
              use of the Service.
            </p>

            <h3 className="text-xl font-medium mt-6 mb-3">Message Frequency</h3>
            <p className="text-foreground/90 leading-relaxed">
              You will receive up to <strong>2 messages per countdown</strong>:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-foreground/90">
              <li>One message approximately 5 minutes before your set time</li>
              <li>One message at your set access restoration time</li>
            </ul>
            <p className="text-foreground/90 leading-relaxed mt-2">
              This is a one-time notification service. You will not receive recurring messages 
              unless you initiate another countdown.
            </p>

            <h3 className="text-xl font-medium mt-6 mb-3">Message and Data Rates</h3>
            <p className="text-foreground/90 leading-relaxed">
              <strong>Message and data rates may apply.</strong> You are responsible for any 
              charges from your mobile carrier for receiving SMS messages.
            </p>

            <h3 className="text-xl font-medium mt-6 mb-3">Opt-Out Instructions</h3>
            <p className="text-foreground/90 leading-relaxed">
              You may opt-out of receiving SMS messages at any time by:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-foreground/90">
              <li>Replying <strong>STOP</strong> to any message you receive</li>
              <li>Not entering your phone number when using the Service</li>
              <li>Refreshing the page before starting a countdown</li>
            </ul>
            <p className="text-foreground/90 leading-relaxed mt-2">
              After replying STOP, you will receive a confirmation message and no further 
              messages will be sent. Note: If you have already started a countdown, scheduled 
              messages may still be delivered as they are pre-scheduled with our carrier.
            </p>

            <h3 className="text-xl font-medium mt-6 mb-3">Help</h3>
            <p className="text-foreground/90 leading-relaxed">
              For help, reply <strong>HELP</strong> to any message or contact us at{' '}
              <a 
                href={`mailto:${contactEmail}`}
                className="text-primary underline hover:text-primary/80"
              >
                {contactEmail}
              </a>.
            </p>

            <h3 className="text-xl font-medium mt-6 mb-3">Supported Carriers</h3>
            <p className="text-foreground/90 leading-relaxed">
              SMS messages are sent via Twilio and support major U.S. carriers including 
              AT&T, Verizon, T-Mobile, Sprint, and others. Carrier delivery is not guaranteed.
            </p>
          </section>

          {/* User Responsibilities */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">User Responsibilities</h2>
            <p className="text-foreground/90 leading-relaxed">
              When using the Service, you agree to:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>Provide accurate and valid phone number information</li>
              <li>Only use phone numbers that you own or have permission to use</li>
              <li>Use the Service for its intended purpose (countdown notifications)</li>
              <li>Not abuse the Service by submitting excessive requests</li>
              <li>Not use the Service for any illegal or unauthorized purpose</li>
            </ul>
          </section>

          {/* Prohibited Uses */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Prohibited Uses</h2>
            <p className="text-foreground/90 leading-relaxed">
              You may not use the Service to:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>Send messages to phone numbers without proper consent</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Interfere with or disrupt the Service</li>
              <li>Attempt to gain unauthorized access to any systems</li>
              <li>Use automated systems to submit requests in bulk</li>
            </ul>
          </section>

          {/* Disclaimer of Warranties */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Disclaimer of Warranties</h2>
            <p className="text-foreground/90 leading-relaxed">
              THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT ANY WARRANTIES 
              OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>Warranties of merchantability or fitness for a particular purpose</li>
              <li>Warranties that the Service will be uninterrupted or error-free</li>
              <li>Warranties that SMS messages will be delivered on time or at all</li>
              <li>Warranties regarding the accuracy of countdown calculations</li>
            </ul>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
            <p className="text-foreground/90 leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, CLAUDE CODE COUNTDOWN AND ITS 
              OPERATORS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, 
              CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-foreground/90">
              <li>Loss of profits or revenue</li>
              <li>Loss of data or missed notifications</li>
              <li>SMS delivery failures or delays</li>
              <li>Any damages arising from use or inability to use the Service</li>
            </ul>
          </section>

          {/* Indemnification */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Indemnification</h2>
            <p className="text-foreground/90 leading-relaxed">
              You agree to indemnify and hold harmless Claude Code Countdown and its 
              operators from any claims, damages, or expenses arising from your use of 
              the Service or violation of these Terms.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Changes to Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes will be 
              effective immediately upon posting to this page. Your continued use of the 
              Service after changes constitutes acceptance of the modified Terms.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Termination</h2>
            <p className="text-foreground/90 leading-relaxed">
              We reserve the right to terminate or suspend access to the Service at any 
              time, without notice, for any reason, including violation of these Terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
            <p className="text-foreground/90 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws 
              of the United States, without regard to conflict of law principles.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="text-foreground/90 leading-relaxed">
              If you have any questions about these Terms, please contact us:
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
            <Link href="/privacy" className="underline hover:text-foreground">Privacy Policy</Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
