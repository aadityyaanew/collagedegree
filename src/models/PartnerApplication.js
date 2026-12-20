import mongoose from 'mongoose';

const partnerApplicationSchema = new mongoose.Schema(
  {
    referenceNumber: { type: String, required: true, unique: true },
    partnerId: { type: String, default: '' }, // Assigned when approved/activated
    model: {
      type: String,
      enum: ['LOM', 'LAM', 'EDUPRENEUR'],
      required: true,
      index: true,
    },
    // Common fields
    fullName: { type: String, required: true, trim: true },
    organizationName: { type: String, default: '', trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    whatsapp: { type: String, default: '', trim: true },
    city: { type: String, default: '', trim: true },
    state: { type: String, default: '', trim: true },
    country: { type: String, default: 'India', trim: true },
    businessAddress: { type: String, default: '', trim: true },

    // Model-specific details stored cleanly
    typeOfBusiness: { type: String, default: '' },
    marketingExperience: { type: String, default: '' },
    leadGenExperience: { type: String, default: '' },
    monthlyLeadVolume: { type: String, default: '' },
    marketingChannels: { type: String, default: '' },
    preferredWorkingModel: { type: String, default: '' },

    yearsOfExperience: { type: String, default: '' },
    counselingExperience: { type: String, default: '' },
    numberOfCounselors: { type: String, default: '' },
    studentNetwork: { type: String, default: '' },
    monthlyExpectedAdmissions: { type: String, default: '' },
    universityPartnershipExp: { type: String, default: '' },
    marketingCapabilities: { type: String, default: '' },
    existingEducationBusiness: { type: String, default: '' },

    // Edupreneur-specific
    currentProfession: { type: String, default: '' },
    professionalBackground: { type: String, default: '' },
    educationQualification: { type: String, default: '' },
    isCurrentCounselor: { type: String, default: '' },
    preferredDegreeCategories: { type: String, default: '' },
    preferredUniversities: { type: String, default: '' },
    heardAboutUs: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    websiteUrl: { type: String, default: '' },

    additionalInfo: { type: String, default: '' },
    documentUrl: { type: String, default: '' },
    documentName: { type: String, default: '' },
    consentAccepted: { type: Boolean, default: true },
    contactAuthorized: { type: Boolean, default: true },

    // Admin management & onboarding tracking
    status: {
      type: String,
      enum: [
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
      ],
      default: 'New Application',
      index: true,
    },
    assignedManager: { type: String, default: '' },
    internalRemarks: { type: String, default: '' },
    agreementDate: { type: String, default: '' },
    kycStatus: { type: String, default: 'Pending' }, // Pending, Verified, Requested, Rejected
    agreementStatus: { type: String, default: 'Pending' }, // Pending, Sent, Completed
    cmsAccessStatus: { type: String, default: 'Not Issued' }, // Not Issued, Pending, Active, Revoked
    apsAccessStatus: { type: String, default: 'Not Issued' }, // Not Issued, Pending, Active, Revoked
    activationDate: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.PartnerApplication ||
  mongoose.model('PartnerApplication', partnerApplicationSchema);
