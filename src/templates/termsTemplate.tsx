// src\templates\termsTemplate.tsx

export const termsTemplate = `
TERMS AND CONDITIONS

Last updated: {{lastUpdated}}

1. AGREEMENT TO TERMS

These Terms and Conditions ("Terms") govern your use of {{companyName}}'s {{serviceType}} located at {{websiteURL}} (the "Service") operated by {{companyName}}.

By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.

2. CONTACT INFORMATION

{{companyName}}
Email: {{contactEmail}}
Jurisdiction: {{jurisdiction}}

{{#acceptableUse}}
3. ACCEPTABLE USE

You may use our Service for lawful purposes only. You agree not to use the Service:
- In any way that violates any applicable federal, state, local, or international law or regulation
- To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity
- To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Service
{{/acceptableUse}}

{{#prohibitedActivities}}
4. PROHIBITED ACTIVITIES

You may not access or use the Service for any purpose other than that for which we make the Service available. Prohibited uses include but are not limited to:
- Systematic retrieval of data or other content from the Service to create or compile a collection
- Making any unauthorized use of the Service, including collecting usernames and/or email addresses of users
- Using the Service to advertise or offer to sell goods and services
- Engaging in unauthorized framing of or linking to the Service
{{/prohibitedActivities}}

{{#userResponsibilities}}
5. USER RESPONSIBILITIES

By using this Service, you represent and warrant that:
- All registration information you submit will be true, accurate, current, and complete
- You will maintain the accuracy of such information and promptly update such registration information as necessary
- You have the legal capacity and you agree to comply with these Terms
- You are not under the age of 13
- You will not access the Service through automated or non-human means
{{/userResponsibilities}}

{{#paymentTerms}}
6. PAYMENT AND SUBSCRIPTION TERMS

{{#isEcommerce}}
Payment is required for certain features of our Service. You agree to provide current, complete, and accurate purchase and account information for all purchases made via the Service.

You further agree to promptly update account and payment information, including email address, payment method, and payment card expiration date, so that we can complete your transactions and contact you as needed.
{{/isEcommerce}}

{{#isSaas}}
Subscription fees are billed in advance on a recurring basis. You will be charged the subscription fee at the beginning of each billing cycle. Subscription fees are non-refundable except as expressly set forth in these Terms.
{{/isSaas}}
{{/paymentTerms}}

{{#refundPolicy}}
7. REFUND POLICY

{{#isSaas}}
We offer a 30-day money-back guarantee for new subscriptions. Refund requests must be made within 30 days of the initial purchase date.
{{/isSaas}}

{{#isEcommerce}}
All sales are final. We do not offer refunds for digital products once they have been delivered.
{{/isEcommerce}}

Refund requests can be submitted by contacting us at {{contactEmail}}.
{{/refundPolicy}}

{{#limitationLiability}}
8. LIMITATION OF LIABILITY

In no event will {{companyName}}, its affiliates, or their licensors, service providers, employees, agents, officers, or directors, be liable for damages of any kind, under any legal theory, arising out of or in connection with your use, or inability to use, the Service.

The limitation of liability set out above does not apply to liability resulting from our gross negligence or willful misconduct.
{{/limitationLiability}}

{{#terminationRules}}
9. TERMINATION

We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.

Upon termination, your right to use the Service will cease immediately. If you wish to terminate your account, you may simply discontinue using the Service.
{{/terminationRules}}

10. GOVERNING LAW

These Terms shall be interpreted and enforced in accordance with the laws of {{jurisdiction}}, without regard to conflict of law provisions.

11. CHANGES TO TERMS

We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.

12. CONTACT US

If you have any questions about these Terms and Conditions, please contact us at {{contactEmail}}.
`;