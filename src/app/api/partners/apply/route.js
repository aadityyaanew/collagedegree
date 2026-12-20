import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/mongodb';
import PartnerApplication from '@/models/PartnerApplication';
import { generatePartnerRef } from '@/lib/partnerDefaults';
import { notifyAdmin } from '@/lib/adminNotify';

export const dynamic = 'force-dynamic';

async function sendApplicantConfirmation({ email, fullName, model, referenceNumber }) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress =
    process.env.RESEND_FROM_EMAIL || 'Compare Degree <no-reply@auth.comparedegree.com>';
  if (!apiKey || !email) return;

  const modelLabel =
    model === 'LAM'
      ? 'LAM (Lead to Admission Model)'
      : model === 'EDUPRENEUR'
      ? 'Edupreneur Network'
      : 'LOM (Lead Only Model)';

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [email],
        subject: `Application Received — ${modelLabel} (${referenceNumber})`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
            <h2 style="margin:0 0 8px;color:#0f172a;font-size:20px;">Thank you for applying, ${fullName}!</h2>
            <p style="margin:0 0 16px;color:#475569;font-size:14px;line-height:1.5;">
              We have received your <strong>${modelLabel}</strong> partnership application with Compare Degree.
            </p>
            <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:14px;margin-bottom:16px;">
              <p style="margin:0;font-size:11px;color:#64748b;text-transform:uppercase;letter-spacing:1px;">Reference Number</p>
              <p style="margin:4px 0 0;font-size:20px;font-weight:bold;color:#9E0927;">${referenceNumber}</p>
            </div>
            <p style="margin:0 0 12px;color:#475569;font-size:13px;line-height:1.5;">
              <strong>What happens next?</strong> An Authorised Relationship Manager will review your application and connect with you for verification, onboarding, and agreement completion.
            </p>
            <p style="margin:0;color:#64748b;font-size:12px;">
              Note: CMS &amp; APS portal credentials are issued only after approval, KYC verification, and agreement completion.
            </p>
          </div>
        `,
      }),
    });
  } catch (err) {
    console.error('Partner confirmation email failed:', err);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam guard
    if (body.websiteTrap && String(body.websiteTrap).trim() !== '') {
      return NextResponse.json({ success: true, referenceNumber: 'IGNORED' }, { status: 200 });
    }

    const model = ['LOM', 'LAM', 'EDUPRENEUR'].includes(String(body.model || '').toUpperCase())
      ? String(body.model).toUpperCase()
      : 'LOM';

    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Full name, email address, and mobile number are required.' },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json({ error: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
    }
    if (body.consentAccepted === false) {
      return NextResponse.json(
        { error: 'Please accept the privacy policy and partner terms.' },
        { status: 400 }
      );
    }

    await dbConnect();

    let referenceNumber = generatePartnerRef(model);
    const exists = await PartnerApplication.findOne({ referenceNumber }).lean();
    if (exists) {
      referenceNumber = `${referenceNumber}-${Math.floor(10 + Math.random() * 89)}`;
    }

    const doc = await PartnerApplication.create({
      referenceNumber,
      model,
      fullName,
      organizationName: String(body.organizationName || '').trim(),
      email,
      phone,
      whatsapp: String(body.whatsapp || '').trim(),
      city: String(body.city || '').trim(),
      state: String(body.state || '').trim(),
      country: String(body.country || 'India').trim(),
      businessAddress: String(body.businessAddress || '').trim(),

      typeOfBusiness: String(body.typeOfBusiness || '').trim(),
      marketingExperience: String(body.marketingExperience || '').trim(),
      leadGenExperience: String(body.leadGenExperience || '').trim(),
      monthlyLeadVolume: String(body.monthlyLeadVolume || '').trim(),
      marketingChannels: String(body.marketingChannels || '').trim(),
      preferredWorkingModel: String(body.preferredWorkingModel || '').trim(),

      yearsOfExperience: String(body.yearsOfExperience || '').trim(),
      counselingExperience: String(body.counselingExperience || '').trim(),
      numberOfCounselors: String(body.numberOfCounselors || '').trim(),
      studentNetwork: String(body.studentNetwork || '').trim(),
      monthlyExpectedAdmissions: String(body.monthlyExpectedAdmissions || '').trim(),
      universityPartnershipExp: String(body.universityPartnershipExp || '').trim(),
      marketingCapabilities: String(body.marketingCapabilities || '').trim(),
      existingEducationBusiness: String(body.existingEducationBusiness || '').trim(),

      currentProfession: String(body.currentProfession || '').trim(),
      professionalBackground: String(body.professionalBackground || '').trim(),
      educationQualification: String(body.educationQualification || '').trim(),
      isCurrentCounselor: String(body.isCurrentCounselor || '').trim(),
      preferredDegreeCategories: String(body.preferredDegreeCategories || '').trim(),
      preferredUniversities: String(body.preferredUniversities || '').trim(),
      heardAboutUs: String(body.heardAboutUs || '').trim(),
      linkedinUrl: String(body.linkedinUrl || '').trim(),
      websiteUrl: String(body.websiteUrl || '').trim(),

      additionalInfo: String(body.additionalInfo || '').trim(),
      documentUrl: String(body.documentUrl || '').trim(),
      documentName: String(body.documentName || '').trim(),
      consentAccepted: true,
      contactAuthorized: Boolean(body.contactAuthorized !== false),
      status: 'New Application',
    });

    await Promise.all([
      sendApplicantConfirmation({ email, fullName, model, referenceNumber }),
      notifyAdmin({
        subject: `[Partner ${model}] ${fullName} (${referenceNumber})`,
        title: `New ${model} Partner Application`,
        source: `Partner With Us (${model})`,
        details: {
          'Reference ID': referenceNumber,
          Model: model,
          Name: fullName,
          Organization: doc.organizationName,
          Email: email,
          Phone: phone,
          WhatsApp: doc.whatsapp,
          Location: [doc.city, doc.state, doc.country].filter(Boolean).join(', '),
          'Document Uploaded': doc.documentName || 'None',
        },
      }),
    ]);

    revalidatePath('/admin/partners');

    return NextResponse.json(
      {
        success: true,
        referenceNumber,
        id: doc._id.toString(),
        message: 'Partner application submitted successfully.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Partner apply error:', error);
    return NextResponse.json(
      { error: 'Failed to submit partner application. Please try again.' },
      { status: 500 }
    );
  }
}
