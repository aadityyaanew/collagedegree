import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import PartnerApplication from '@/models/PartnerApplication';
import { verifyAdminRequest } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const { searchParams } = new URL(request.url);
    const model = searchParams.get('model') || '';
    const status = searchParams.get('status') || '';
    const q = (searchParams.get('q') || '').trim();

    const filter = {};
    if (model && model !== 'ALL') filter.model = model;
    if (status && status !== 'ALL') filter.status = status;
    if (q) {
      filter.$or = [
        { fullName: { $regex: q, $options: 'i' } },
        { phone: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { referenceNumber: { $regex: q, $options: 'i' } },
      ];
    }

    const [allApps, filteredApps] = await Promise.all([
      PartnerApplication.find({}, 'model status kycStatus agreementStatus').lean(),
      PartnerApplication.find(filter).sort({ createdAt: -1 }).lean(),
    ]);

    const stats = {
      total: allApps.length,
      lom: allApps.filter((a) => a.model === 'LOM').length,
      lam: allApps.filter((a) => a.model === 'LAM').length,
      edupreneur: allApps.filter((a) => a.model === 'EDUPRENEUR').length,
      newCount: allApps.filter((a) => a.status === 'New Application').length,
      underReview: allApps.filter((a) => a.status === 'Under Review').length,
      approved: allApps.filter((a) => a.status === 'Approved').length,
      rejected: allApps.filter((a) => a.status === 'Rejected').length,
      agreementPending: allApps.filter((a) => a.status === 'Agreement Pending' || a.agreementStatus === 'Pending').length,
      verificationPending: allApps.filter((a) => a.status === 'Verification Pending' || a.kycStatus === 'Pending').length,
      activated: allApps.filter((a) => a.status === 'Partner Activated').length,
    };

    return NextResponse.json({
      stats,
      applications: filteredApps.map((a) => ({ ...a, _id: a._id.toString() })),
    });
  } catch (error) {
    console.error('Admin partners GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch partner applications' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: 'Missing application id' }, { status: 400 });

    const allowed = {
      partnerId: updates.partnerId,
      status: updates.status,
      assignedManager: updates.assignedManager,
      internalRemarks: updates.internalRemarks,
      agreementDate: updates.agreementDate,
      kycStatus: updates.kycStatus,
      agreementStatus: updates.agreementStatus,
      cmsAccessStatus: updates.cmsAccessStatus,
      apsAccessStatus: updates.apsAccessStatus,
      activationDate: updates.activationDate,
    };
    Object.keys(allowed).forEach((k) => {
      if (allowed[k] === undefined) delete allowed[k];
    });

    const updated = await PartnerApplication.findByIdAndUpdate(
      id,
      { $set: allowed },
      { new: true }
    ).lean();

    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ ...updated, _id: updated._id.toString() });
  } catch (error) {
    console.error('Admin partners PUT error:', error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await PartnerApplication.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
