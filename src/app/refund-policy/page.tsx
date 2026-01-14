export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Refund Policy</h1>
          <p className="text-gray-400 mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-300 leading-relaxed">
            Thank you for using Legal Generator. We strive to provide high-quality legal document generation services. 
            This Refund Policy outlines the terms and conditions for refunds and cancellations.
          </p>
        </div>

        {/* Refund Eligibility */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">1. Refund Eligibility</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>
              We offer a <strong>30-day money-back guarantee</strong> for all paid subscriptions and services, 
              subject to the following conditions:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Refund requests must be submitted within 30 days of the original purchase date</li>
              <li>The service must not have been excessively used or abused</li>
              <li>You must provide a valid reason for the refund request</li>
              <li>Refunds are processed to the original payment method</li>
            </ul>
          </div>
        </div>

        {/* Non-Refundable Services */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">2. Non-Refundable Services</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>The following are <strong>not eligible</strong> for refunds:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Free tier or trial services</li>
              <li>Services purchased more than 30 days ago</li>
              <li>Subscriptions that have been cancelled but not yet expired</li>
              <li>Custom legal consultation services (if applicable)</li>
              <li>Third-party services or integrations</li>
            </ul>
          </div>
        </div>

        {/* Subscription Cancellation */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">3. Subscription Cancellation</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>
              You may cancel your subscription at any time. Upon cancellation:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You will retain access to paid features until the end of your current billing period</li>
              <li>No further charges will be made after the current period ends</li>
              <li>Cancellations do not automatically trigger refunds unless within the 30-day window</li>
              <li>You can reactivate your subscription at any time</li>
            </ul>
          </div>
        </div>

        {/* Refund Process */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">4. Refund Process</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>To request a refund:</p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>Contact our support team at <strong>support@legalgenerator.com</strong></li>
              <li>Include your order number and reason for the refund request</li>
              <li>Our team will review your request within 2-3 business days</li>
              <li>If approved, refunds are processed within 5-10 business days</li>
              <li>You will receive a confirmation email once the refund is processed</li>
            </ol>
          </div>
        </div>

        {/* Payment Terms */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">5. Payment Terms</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All payments are processed securely through our payment provider</li>
              <li>Subscription fees are billed in advance on a recurring basis</li>
              <li>Prices are subject to change with 30 days notice</li>
              <li>Failed payments may result in service suspension</li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">6. Contact Us</h2>
          <div className="text-gray-300 space-y-2 leading-relaxed">
            <p>
              If you have any questions about our Refund Policy, please contact us:
            </p>
            <p className="mt-4">
              <strong>Email:</strong> support@legalgenerator.com<br />
              <strong>Response Time:</strong> Within 24-48 hours
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
          <p className="text-sm text-gray-400 italic">
            This refund policy is subject to change without notice. We reserve the right to modify 
            or update this policy at any time. Continued use of our services constitutes acceptance 
            of any changes.
          </p>
        </div>
      </div>
    </div>
  );
}