// src\app\cookies-policy\page.tsx
export default function CookiesPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-3xl font-bold">Cookies Policy</h1>
          <p className="text-gray-400 mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-300 leading-relaxed">
            This Cookies Policy explains how Legal Generator uses cookies and similar technologies 
            to recognize you when you visit our website. It explains what these technologies are 
            and why we use them, as well as your rights to control our use of them.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">1. What Are Cookies?</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>
              Cookies are small data files that are placed on your computer or mobile device when you visit a website. 
              Cookies are widely used by website owners to make their websites work, or to work more efficiently, 
              as well as to provide reporting information.
            </p>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">2. Types of Cookies We Use</h2>
          <div className="text-gray-300 space-y-4 leading-relaxed">
            <div>
              <h3 className="font-semibold text-white mb-2">Essential Cookies</h3>
              <p>These cookies are necessary for the website to function and cannot be switched off. 
              They are usually only set in response to actions made by you such as setting your privacy preferences, 
              logging in or filling in forms.</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Analytics Cookies</h3>
              <p>These cookies allow us to count visits and traffic sources so we can measure and improve 
              the performance of our site. They help us know which pages are the most and least popular 
              and see how visitors move around the site.</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Functionality Cookies</h3>
              <p>These cookies enable the website to provide enhanced functionality and personalization. 
              They may be set by us or by third party providers whose services we have added to our pages.</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">3. How We Use Cookies</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>We use cookies for the following purposes:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>To enable certain functions of the website</li>
              <li>To provide analytics and track usage patterns</li>
              <li>To store your preferences and settings</li>
              <li>To improve user experience and website performance</li>
              <li>To understand how visitors interact with our website</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">4. Third-Party Cookies</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>
              In addition to our own cookies, we may also use various third-party cookies to report 
              usage statistics of the website and deliver advertisements on and through the website.
            </p>
            <p className="mt-3">Third-party services we use may include:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Google Analytics - for website analytics</li>
              <li>Social media platforms - for social sharing features</li>
              <li>Payment processors - for secure transactions</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">5. Your Cookie Choices</h2>
          <div className="text-gray-300 space-y-3 leading-relaxed">
            <p>
              You have the right to decide whether to accept or reject cookies. You can exercise your 
              cookie preferences by clicking on the appropriate opt-out links provided in the cookie banner.
            </p>
            <p className="mt-3">You can also set or amend your web browser controls to accept or refuse cookies:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Chrome: Settings → Privacy and security → Cookies</li>
              <li>Firefox: Options → Privacy & Security → Cookies</li>
              <li>Safari: Preferences → Privacy → Cookies</li>
              <li>Edge: Settings → Privacy → Cookies</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">6. Contact Us</h2>
          <div className="text-gray-300 space-y-2 leading-relaxed">
            <p>
              If you have any questions about our use of cookies, please contact us:
            </p>
            <p className="mt-4">
              <strong>Email:</strong> support@legalgenerator.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}