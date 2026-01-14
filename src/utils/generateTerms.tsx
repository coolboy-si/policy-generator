// src\utils\generateTerms.tsx

import { termsTemplate } from '../templates/termsTemplate';

export interface TermsFormData {
  companyName: string;
  websiteURL: string;
  contactEmail: string;
  jurisdiction: string;
  serviceType: string;
  sections: string[];
}

export function generateTermsAndConditions(data: TermsFormData): string {
  let result = termsTemplate;
  
  // Replace basic placeholders
  result = result.replace(/{{companyName}}/g, data.companyName || '[Company Name]');
  result = result.replace(/{{websiteURL}}/g, data.websiteURL || '[Website URL]');
  result = result.replace(/{{contactEmail}}/g, data.contactEmail || '[Contact Email]');
  result = result.replace(/{{jurisdiction}}/g, data.jurisdiction || '[Jurisdiction]');
  result = result.replace(/{{serviceType}}/g, data.serviceType || 'website');
  result = result.replace(/{{lastUpdated}}/g, new Date().toLocaleDateString());
  
  // Handle conditional sections
  const sections = data.sections || [];
  
  // Process each conditional section
  result = processConditionalSection(result, 'acceptableUse', sections.includes('acceptableUse'));
  result = processConditionalSection(result, 'prohibitedActivities', sections.includes('prohibitedActivities'));
  result = processConditionalSection(result, 'userResponsibilities', sections.includes('userResponsibilities'));
  result = processConditionalSection(result, 'paymentTerms', sections.includes('paymentTerms'));
  result = processConditionalSection(result, 'refundPolicy', sections.includes('refundPolicy'));
  result = processConditionalSection(result, 'limitationLiability', sections.includes('limitationLiability'));
  result = processConditionalSection(result, 'terminationRules', sections.includes('terminationRules'));
  
  // Handle service type specific content
  result = processConditionalSection(result, 'isEcommerce', data.serviceType === 'E-commerce');
  result = processConditionalSection(result, 'isSaas', data.serviceType === 'SaaS');
  
  return result.trim();
}

function processConditionalSection(template: string, sectionName: string, include: boolean): string {
  const startTag = `{{#${sectionName}}}`;
  const endTag = `{{/${sectionName}}}`;
  
  const startIndex = template.indexOf(startTag);
  const endIndex = template.indexOf(endTag);
  
  if (startIndex === -1 || endIndex === -1) {
    return template;
  }
  
  if (include) {
    // Remove the conditional tags but keep the content
    return template.replace(startTag, '').replace(endTag, '');
  } else {
    // Remove the entire section including content
    return template.substring(0, startIndex) + template.substring(endIndex + endTag.length);
  }
}