"use client";

import { useState } from "react";

export default function DisclaimerPage() {
  const [form, setForm] = useState({
    companyName: "",
    websiteURL: "",
    contactEmail: "",
  });

  const [result, setResult] = useState("");

  const handleGenerate = () => {
    const disclaimer = generateDisclaimer(form);
    setResult(disclaimer);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Disclaimer Generator</h1>
          <p className="text-gray-400">
            Generate a professional disclaimer to limit liability and clarify information usage
          </p>
        </div>

        {/* Business Information */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="font-semibold text-xl mb-6 text-blue-400">Business Information</h2>
          <input
            className="w-full mb-3 p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Company Name *"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          />
          <input
            className="w-full mb-3 p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Website URL *"
            value={form.websiteURL}
            onChange={(e) => setForm({ ...form, websiteURL: e.target.value })}
          />
          <input
            className="w-full p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Contact Email *"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-lg font-semibold text-lg transition-colors"
          disabled={!form.companyName || !form.websiteURL || !form.contactEmail}
        >
          Generate Disclaimer
        </button>

        {/* Result */}
        {result && (
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-xl text-blue-400">Generated Disclaimer</h2>
              <button
                onClick={copyToClipboard}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm transition-colors"
              >
                Copy to Clipboard
              </button>
            </div>
            <div className="bg-black p-6 rounded-lg max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed">
                {result}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function generateDisclaimer(data: { companyName: string; websiteURL: string; contactEmail: string }): string {
  return `DISCLAIMER

Last updated: ${new Date().toLocaleDateString()}

WEBSITE DISCLAIMER FOR ${data.companyName.toUpperCase()}

The information provided by ${data.companyName} ("we," "us," or "our") on ${data.websiteURL} (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.

UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE. YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS SOLELY AT YOUR OWN RISK.

1. NO PROFESSIONAL ADVICE

The Site cannot and does not contain legal, financial, medical, or professional advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice.

Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of professional advice.

THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THE SITE IS SOLELY AT YOUR OWN RISK.

2. NO LEGAL ADVICE DISCLAIMER

The legal information on this website is provided "as is" without any representations or warranties, express or implied. ${data.companyName} makes no representations or warranties in relation to the legal information on this website.

This website does not provide legal advice. All information, content, and materials available on this site are for general informational purposes only. Information on this website may not constitute the most up-to-date legal or other information.

Readers of this website should contact their attorney to obtain advice with respect to any particular legal matter. No reader, user, or browser of this site should act or refrain from acting on the basis of information on this site without first seeking legal advice from counsel in the relevant jurisdiction.

3. EXTERNAL LINKS DISCLAIMER

The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.

WE DO NOT WARRANT, ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR THE ACCURACY OR RELIABILITY OF ANY INFORMATION OFFERED BY THIRD-PARTY WEBSITES LINKED THROUGH THE SITE OR ANY WEBSITE OR FEATURE LINKED IN ANY BANNER OR OTHER ADVERTISING.

WE WILL NOT BE A PARTY TO OR IN ANY WAY BE RESPONSIBLE FOR MONITORING ANY TRANSACTION BETWEEN YOU AND THIRD-PARTY PROVIDERS OF PRODUCTS OR SERVICES.

4. ERRORS AND OMISSIONS DISCLAIMER

While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, ${data.companyName} is not responsible for any errors or omissions or for the results obtained from the use of this information.

All information in this site is provided "as is", with no guarantee of completeness, accuracy, timeliness or of the results obtained from the use of this information, and without warranty of any kind, express or implied, including, but not limited to warranties of performance, merchantability, and fitness for a particular purpose.

In no event will ${data.companyName}, its related partnerships or corporations, or the partners, agents or employees thereof be liable to you or anyone else for any decision made or action taken in reliance on the information in this Site or for any consequential, special or similar damages, even if advised of the possibility of such damages.

5. FAIR USE DISCLAIMER

This site may contain copyrighted material, the use of which has not always been specifically authorized by the copyright owner. We are making such material available for criticism, comment, news reporting, teaching, scholarship, or research.

We believe this constitutes a "fair use" of any such copyrighted material as provided for in section 107 of the United States Copyright law.

If you wish to use copyrighted material from this site for purposes of your own that go beyond fair use, you must obtain permission from the copyright owner.

6. VIEWS EXPRESSED DISCLAIMER

The Site may contain views and opinions which are those of the authors and do not necessarily reflect the official policy or position of any other author, agency, organization, employer or company, including ${data.companyName}.

Comments published by users are their sole responsibility and the users will take full responsibility, liability and blame for any libel or litigation that results from something written in or as a direct result of something written in a comment.

${data.companyName} is not liable for any comment published by users and reserves the right to delete any comment for any reason whatsoever.

7. NO RESPONSIBILITY DISCLAIMER

The information on the Site is provided with the understanding that ${data.companyName} is not herein engaged in rendering legal, accounting, tax, or other professional advice and services. As such, it should not be used as a substitute for consultation with professional accounting, tax, legal or other competent advisers.

In no event shall ${data.companyName} or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever arising out of or in connection with your access or use or inability to access or use the Site.

8. USE AT YOUR OWN RISK DISCLAIMER

All information in the Site is provided "as is", with no guarantee of completeness, accuracy, timeliness or of the results obtained from the use of this information, and without warranty of any kind, express or implied, including, but not limited to warranties of performance, merchantability and fitness for a particular purpose.

${data.companyName} will not be liable to You or anyone else for any decision made or action taken in reliance on the information given by the Site or for any consequential, special or similar damages, even if advised of the possibility of such damages.

9. CONTACT INFORMATION

If you have any questions about this Disclaimer, please contact us at:

Email: ${data.contactEmail}
Website: ${data.websiteURL}

This disclaimer was last updated on ${new Date().toLocaleDateString()}.`;
}