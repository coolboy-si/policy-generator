// src/utils/generatePrivacyPolicy.ts

import { privacyPolicyTemplate } from "@/src/templates/privacyPolicy";

export type PrivacyPolicyData = {
  companyName: string;
  websiteURL: string;
  email: string;
  dataCollected: string[];
  dataUsage: string[];
  thirdPartyServices: string[];
  userRights: string[];
};

export function generatePrivacyPolicy(data: PrivacyPolicyData) {
  let policy = privacyPolicyTemplate;

  policy = policy.replace(/{{companyName}}/g, data.companyName);
  policy = policy.replace(/{{websiteURL}}/g, data.websiteURL);
  policy = policy.replace(/{{email}}/g, data.email);
  policy = policy.replace(/{{date}}/g, new Date().toDateString());

  policy = policy.replace(
    /{{dataCollected}}/g,
    data.dataCollected.join(", ")
  );

  policy = policy.replace(
    /{{dataUsage}}/g,
    data.dataUsage.join(", ")
  );

  policy = policy.replace(
    /{{thirdPartyServices}}/g,
    data.thirdPartyServices.join(", ")
  );

  policy = policy.replace(
    /{{userRights}}/g,
    data.userRights.join(", ")
  );

  return policy;
}
