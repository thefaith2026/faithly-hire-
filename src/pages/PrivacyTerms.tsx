import React from 'react';
import { Shield, BookOpen, AlertTriangle, ArrowLeft } from 'lucide-react';

export default function PrivacyTerms({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-300 selection:bg-blue-600 selection:text-white font-sans py-12 px-6 text-left relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Back navigation */}
        <button 
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Landing Page
        </button>

        {/* Title */}
        <div className="space-y-3 border-b border-neutral-900 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-display">Privacy Policy & Terms of Service</h1>
          <p className="text-neutral-500 text-sm">Last updated: June 26, 2026</p>
        </div>

        {/* Part 1: Privacy Policy */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">Privacy Policy</h2>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-neutral-400">
            <p>
              Your trust is our paramount asset. Below is a complete disclosure of our data processing, storage limits, and integration architectures.
            </p>
            
            <h3 className="font-semibold text-neutral-200 mt-4 text-sm">1. Data Collected</h3>
            <p>
              We process account coordinates (email addresses and display names), raw or parsed resume text files, customized alert watches (search term flags), and system event tracking logs. Payment processing is completely handled securely through Stripe, ensuring we never store or parse raw credit card credentials on our servers.
            </p>

            <h3 className="font-semibold text-neutral-200 mt-4 text-sm">2. AI Integration Protocols</h3>
            <p>
              FaithlyHire employs the @google/genai SDK on our backend servers to fulfill keyword analysis, STAR rephrasing, and mock coaching actions. No data parsed by our servers is ever sold or shared with public recruitment agencies without your application consent.
            </p>

            <h3 className="font-semibold text-neutral-200 mt-4 text-sm">3. Children's Privacy</h3>
            <p>
              We do not intentionally gather data from children under 13. If you believe any such details are recorded on our platform, email privacy@faithlyhire.com for instant data deletion.
            </p>
          </div>
        </section>

        {/* Part 2: Terms of Service */}
        <section className="space-y-6 border-t border-neutral-900 pt-8">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">Terms of Service</h2>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-neutral-400">
            <p>
              By accessing or creating an account on FaithlyHire, you agree to these legal conditions:
            </p>

            <h3 className="font-semibold text-neutral-200 mt-4 text-sm">1. Usage License</h3>
            <p>
              FaithlyHire grants you a personal, revocable, non-transferable license to search direct corporate boards and optimize resumes. Any automated scraping or reverse engineering of our crawler API is strictly prohibited.
            </p>

            <h3 className="font-semibold text-neutral-200 mt-4 text-sm">2. Affiliate Regulations</h3>
            <p>
              Affiliates receive a lifetime 20% recurring monthly commission for every referred active paid subscriber. Self-referrals or misleading promotional campaigns are terms for immediate account suspension and commission forfeiture.
            </p>

            <h3 className="font-semibold text-neutral-200 mt-4 text-sm">3. Indemnification</h3>
            <p>
              FaithlyHire provides direct search matches "as-is" without direct employment guarantees. You agree to hold FaithlyHire harmless against any loss or damage resulting from application rejections.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
