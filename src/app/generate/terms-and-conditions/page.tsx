// src\app\generate\terms-and-conditions\page.tsx
"use client";

import { useState } from "react";
import { generateTermsAndConditions, TermsFormData } from "../../../utils/generateTerms";

export default function TermsAndConditionsPage() {
  const [form, setForm] = useState<TermsFormData>({
    companyName: "",
    websiteURL: "",
    contactEmail: "",
    jurisdiction: "",
    serviceType: "Website",
    sections: [],
  });

  const [result, setResult] = useState("");

  const handleInputChange = (field: keyof TermsFormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSectionToggle = (section: string) => {
    setForm(prev => ({
      ...prev,
      sections: prev.sections.includes(section)
        ? prev.sections.filter(s => s !== section)
        : [...prev.sections, section]
    }));
  };

  const handleGenerate = () => {
    const terms = generateTermsAndConditions(form);
    setResult(terms);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('Copied to clipboard!');
  };

  const downloadAsFile = () => {
    const element = document.createElement('a');
    const file = new Blob([result], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${form.companyName || 'terms-and-conditions'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Terms & Conditions Generator</h1>
          <p className="text-gray-400">
            Create comprehensive terms and conditions for your business
          </p>
        </div>

        {/* Business Information */}
        <Card title="Business Information">
          <input
            className="w-full mb-3 p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Company Name *"
            value={form.companyName}
            onChange={(e) => handleInputChange("companyName", e.target.value)}
          />
          <input
            className="w-full mb-3 p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Website/App URL *"
            value={form.websiteURL}
            onChange={(e) => handleInputChange("websiteURL", e.target.value)}
          />
          <input
            className="w-full mb-3 p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Contact Email *"
            value={form.contactEmail}
            onChange={(e) => handleInputChange("contactEmail", e.target.value)}
          />
          <input
            className="w-full mb-3 p-3 rounded bg-gray-700 border border-gray-600"
            placeholder="Country/Jurisdiction *"
            value={form.jurisdiction}
            onChange={(e) => handleInputChange("jurisdiction", e.target.value)}
          />
          <select
            className="w-full p-3 rounded bg-gray-700 border border-gray-600"
            value={form.serviceType}
            onChange={(e) => handleInputChange("serviceType", e.target.value)}
          >
            <option value="Website">Website</option>
            <option value="App">Mobile App</option>
            <option value="SaaS">SaaS Platform</option>
            <option value="E-commerce">E-commerce Store</option>
          </select>
        </Card>

        {/* Legal Sections */}
        <Card title="Include These Sections">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Checkbox
              label="Acceptable Use Rules"
              description="Define what users can and cannot do"
              checked={form.sections.includes("acceptableUse")}
              onChange={() => handleSectionToggle("acceptableUse")}
            />
            <Checkbox
              label="Prohibited Activities"
              description="List specific forbidden actions"
              checked={form.sections.includes("prohibitedActivities")}
              onChange={() => handleSectionToggle("prohibitedActivities")}
            />
            <Checkbox
              label="User Responsibilities"
              description="What users must agree to do"
              checked={form.sections.includes("userResponsibilities")}
              onChange={() => handleSectionToggle("userResponsibilities")}
            />
            <Checkbox
              label="Payment & Subscription Terms"
              description="For paid services (optional)"
              checked={form.sections.includes("paymentTerms")}
              onChange={() => handleSectionToggle("paymentTerms")}
            />
            <Checkbox
              label="Refund Policy"
              description="Return and refund rules (optional)"
              checked={form.sections.includes("refundPolicy")}
              onChange={() => handleSectionToggle("refundPolicy")}
            />
            <Checkbox
              label="Limitation of Liability"
              description="Protect your business from claims"
              checked={form.sections.includes("limitationLiability")}
              onChange={() => handleSectionToggle("limitationLiability")}
            />
            <Checkbox
              label="Termination & Suspension"
              description="Rules for ending user accounts"
              checked={form.sections.includes("terminationRules")}
              onChange={() => handleSectionToggle("terminationRules")}
            />
          </div>
        </Card>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-lg font-semibold text-lg transition-colors"
          disabled={!form.companyName || !form.websiteURL || !form.contactEmail}
        >
          Generate Terms & Conditions
        </button>

        {/* Result */}
        {result && (
          <Card title="Generated Terms & Conditions">
            <div className="flex justify-end gap-2 mb-4">
              <button
                onClick={copyToClipboard}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm transition-colors"
              >
                📋 Copy
              </button>
              <button
                onClick={downloadAsFile}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm transition-colors"
              >
                ⬇️ Download
              </button>
            </div>
            <div className="bg-black p-6 rounded-lg max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed">
                {result}
              </pre>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
      <h2 className="font-semibold text-xl mb-6 text-blue-400">{title}</h2>
      {children}
    </div>
  );
}

function Checkbox({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-start gap-3 p-3 rounded-lg bg-gray-700 hover:bg-gray-650 cursor-pointer transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="mt-1 w-4 h-4 text-blue-600 bg-gray-600 border-gray-500 rounded focus:ring-blue-500"
      />
      <div>
        <div className="font-medium text-white">{label}</div>
        <div className="text-sm text-gray-400">{description}</div>
      </div>
    </label>
  );
}