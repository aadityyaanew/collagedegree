export const PARTNER_STATUSES = [
  'New Application',
  'Under Review',
  'Contacted',
  'Documents Requested',
  'Verification Pending',
  'Agreement Pending',
  'Approved',
  'Partner Activated',
  'Rejected',
  'On Hold',
];

export const DEFAULT_PARTNER_FAQS = [
  {
    question: 'Who can become a Compare Degree partner?',
    answer:
      'Digital marketers, admission counselors, coaching institutes, education consultants, recruitment professionals, and individuals with a student or working-professional network can apply for the model best suited to them.',
  },
  {
    question: 'What is the difference between LOM and LAM?',
    answer:
      'In LOM (Lead Only Model), you focus solely on generating and sharing qualified student inquiries while Compare Degree handles counseling and admission operations. In LAM (Lead to Admission Model), you manage the journey from lead generation to admission completion with full CMS & APS support and higher admission-based payouts.',
  },
  {
    question: 'What is an Edupreneur?',
    answer:
      'An Edupreneur is an independent freelance education counselor who connects students and working professionals with UGC-approved online UG and PG degree programs through Compare Degree’s ecosystem—without having to run a full consultancy or office.',
  },
  {
    question: 'Do I need to own a company to become an Edupreneur?',
    answer:
      'No. Individual professionals, freelance counselors, and educators can apply as Edupreneurs. Basic identity/KYC verification and an executed agreement are required before onboarding activation.',
  },
  {
    question: 'Can I work as a freelance education counselor?',
    answer:
      'Yes. The Edupreneur Network is designed specifically for independent and freelance counselors who want flexible work supported by Compare Degree’s university catalog, counseling team, and portals.',
  },
  {
    question: 'How are partner payouts calculated?',
    answer:
      'Payouts depend on the chosen partnership model (lead-based for LOM, admission-based for LAM and Edupreneurs), program/university terms, verification eligibility, and the executed partner agreement.',
  },
  {
    question: 'When are payouts processed?',
    answer:
      'Payouts follow a transparent verification and defined settlement cycle governed by the executed partnership agreement and applicable university settlement timelines. Compare Degree prioritizes timely bank-account settlements.',
  },
  {
    question: 'Is there a minimum lead or admission requirement?',
    answer:
      'Minimum expectations vary by model and agreement terms. Your Authorised Relationship Manager will walk you through the exact terms during onboarding.',
  },
  {
    question: 'Does Compare Degree provide counseling support?',
    answer:
      'Yes. Eligible partners get access to experienced admission counselors who help with program selection, student queries, university comparisons, and conversion support.',
  },
  {
    question: 'Does Compare Degree provide marketing creatives?',
    answer:
      'Yes. Partners receive access to campaign guidance, promotional banners, university program assets, and social media content assistance as applicable to their partnership tier.',
  },
  {
    question: 'What is CMS?',
    answer:
      'CMS (cms.comparedegree.com) is Compare Degree’s centralized Partner Sales CRM for lead management, lead allocation, student details, follow-up tracking, counselor activity, and admission progress.',
  },
  {
    question: 'What is APS?',
    answer:
      'APS (aps.comparedegree.com) is the Admission Processing System that helps streamline application submission, document coordination, review tracking, and admission status visibility.',
  },
  {
    question: 'How do I receive portal login credentials?',
    answer:
      'Portal credentials are never generated automatically upon form submission. They are issued separately by our onboarding team after document verification, approval, and completion of the partnership agreement.',
  },
  {
    question: 'What documents are required for onboarding?',
    answer:
      'Typical onboarding documentation includes valid identity/KYC proof, bank account details for payouts, and applicable business registration documents for organization-level LOM/LAM partners.',
  },
  {
    question: 'Can I work remotely?',
    answer:
      'Yes. Both Edupreneurs and digital LOM/LAM partners can operate remotely from anywhere in India using our online CMS and APS ecosystems.',
  },
  {
    question: 'Can I upgrade from LOM to LAM?',
    answer:
      'Yes. Existing LOM partners who want to take ownership of the complete counseling and admission journey can request an upgrade through their Authorised Relationship Manager.',
  },
];

export function generatePartnerRef(model = 'LOM') {
  const prefix =
    model === 'LAM' ? 'CD-LAM' : model === 'EDUPRENEUR' ? 'CD-EDU' : 'CD-LOM';
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${rand}`;
}
