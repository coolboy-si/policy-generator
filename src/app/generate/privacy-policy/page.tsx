// src\app\generate\privacy-policy\page.tsx
"use client";

import { useState } from "react";
import { generatePrivacyPolicy } from "@/src/utils/generatePrivacyPolicy";

export default function PrivacyPolicyPage() {
  const [form, setForm] = useState({
    companyName: "",
    websiteURL: "",
    email: "",
    dataCollected: [] as string[],
    dataUsage: [] as string[],
    thirdPartyServices: [] as string[],
    userRights: [] as string[],
  });

  const [result, setResult] = useState("");

  const handleCheckbox = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: Array.isArray(prev[field])
        ? prev[field].includes(value)
          ? prev[field].filter((v) => v !== value)
          : [...prev[field], value]
        : prev[field],
    }));
  };

  const handleGenerate = () => {
    const policy = generatePrivacyPolicy(form);
    setResult(policy);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('Copied to clipboard!');
  };

  const downloadAsPDF = () => {
    // Create a simple text file download (PDF requires jspdf library)
    const element = document.createElement('a');
    const file = new Blob([result], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${form.companyName || 'privacy-policy'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Privacy Policy Generator</h1>
          <p className="text-gray-400">
            Create a customized privacy policy for your website
          </p>
        </div>

        {/* Business Info */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="font-semibold text-xl mb-4">Business Information</h2>
          <input
            className="w-full mb-3 p-2 rounded bg-gray-700"
            placeholder="Company Name"
            onChange={(e) =>
              setForm({ ...form, companyName: e.target.value })
            }
          />
          <input
            className="w-full mb-3 p-2 rounded bg-gray-700"
            placeholder="Website URL"
            onChange={(e) =>
              setForm({ ...form, websiteURL: e.target.value })
            }
          />
          <input
            className="w-full p-2 rounded bg-gray-700"
            placeholder="Contact Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        {/* Data Collection */}
        <Card title="What data do you collect?">
          {["Name", "Email", "Phone", "Cookies", "Payment Info"].map((item) => (
            <Checkbox
              key={item}
              label={item}
              onChange={() =>
                handleCheckbox("dataCollected", item)
              }
            />
          ))}
        </Card>

        {/* Data Usage */}
        <Card title="How do you use the data?">
          {["Customer Support", "Marketing", "Analytics", "Security"].map(
            (item) => (
              <Checkbox
                key={item}
                label={item}
                onChange={() =>
                  handleCheckbox("dataUsage", item)
                }
              />
            )
          )}
        </Card>

        {/* Third Party */}
        <Card title="Third-party services">
          {["Google Analytics", "Payment Gateway", "Ads"].map((item) => (
            <Checkbox
              key={item}
              label={item}
              onChange={() =>
                handleCheckbox("thirdPartyServices", item)
              }
            />
          ))}
        </Card>

        {/* User Rights */}
        <Card title="User Rights">
          {["Access Data", "Delete Data", "Opt-out"].map((item) => (
            <Checkbox
              key={item}
              label={item}
              onChange={() =>
                handleCheckbox("userRights", item)
              }
            />
          ))}
        </Card>

        {/* Button */}
        <button
          onClick={handleGenerate}
          className="bg-green-600 px-6 py-3 rounded font-semibold"
        >
          Generate Privacy Policy
        </button>

        {/* Result */}
        {result && (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-xl">Generated Privacy Policy</h2>
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="bg-blue-600 px-4 py-2 rounded text-sm hover:bg-blue-700"
                >
                  📋 Copy
                </button>
                <button
                  onClick={downloadAsPDF}
                  className="bg-green-600 px-4 py-2 rounded text-sm hover:bg-green-700"
                >
                  ⬇️ Download
                </button>
              </div>
            </div>
            <pre className="bg-black p-6 rounded whitespace-pre-wrap text-sm max-h-96 overflow-y-auto">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h2 className="font-semibold text-xl mb-4">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Checkbox({
  label,
  onChange,
}: {
  label: string;
  onChange: () => void;
}) {
  return (
    <label className="flex gap-2 items-center">
      <input type="checkbox" onChange={onChange} />
      {label}
    </label>
  );
}