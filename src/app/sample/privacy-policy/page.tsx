"use client";

export default function SamplePrivacyPolicyPage() {
  const copyToClipboard = () => {
    const sampleText = document.getElementById('sample-content')?.innerText || '';
    navigator.clipboard.writeText(sampleText);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Sample Privacy Policy</h1>
          <p className="text-gray-400">
            Preview of a generated privacy policy document
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-xl text-blue-400">Sample Document</h2>
            <button
              onClick={copyToClipboard}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm transition-colors"
            >
              Copy to Clipboard
            </button>
          </div>
          <div className="bg-black p-6 rounded-lg max-h-96 overflow-y-auto">
            <pre id="sample-content" className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed">
{`PRIVACY POLICY

Last updated: ${new Date().toLocaleDateString()}

1. INTRODUCTION

Welcome to [Company Name] ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy.

This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website [Website URL].

2. INFORMATION WE COLLECT

We collect the following types of information:

Personal Information:
- Name
- Email address
- Phone number
- Payment information

Technical Data:
- Cookies and tracking technologies
- IP address and browser information
- Usage data and analytics

3. HOW WE USE YOUR INFORMATION

We use the information we collect for:

- Customer Support: To respond to your inquiries and provide assistance
- Marketing: To send promotional emails and updates (with your consent)
- Analytics: To understand how users interact with our services
- Security: To protect against fraud and unauthorized access

4. THIRD-PARTY SERVICES

We may share your information with:

- Google Analytics: For website analytics and performance tracking
- Payment Gateways: To process transactions securely
- Advertising Partners: To deliver relevant ads (with your consent)

5. YOUR RIGHTS

You have the right to:

- Access Data: Request a copy of your personal information
- Delete Data: Request deletion of your personal information
- Opt-out: Unsubscribe from marketing communications

6. DATA SECURITY

We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.

7. COOKIES

We use cookies to enhance your browsing experience. You can control cookie preferences through your browser settings.

8. CHILDREN'S PRIVACY

Our services are not intended for children under 13. We do not knowingly collect information from children.

9. CHANGES TO THIS POLICY

We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.

10. CONTACT US

If you have questions about this Privacy Policy, please contact us at:

Email: [Contact Email]
Website: [Website URL]

This is a sample document. Please customize it according to your specific needs and consult with a legal professional.`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}