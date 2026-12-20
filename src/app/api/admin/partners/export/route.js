import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import PartnerApplication from '@/models/PartnerApplication';
import { verifyAdminRequest } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await dbConnect();
  const apps = await PartnerApplication.find({}).sort({ createdAt: -1 }).lean();

  const headers = [
    'Reference Number',
    'Partner ID',
    'Model',
    'Full Name',
    'Organization',
    'Email',
    'Phone',
    'WhatsApp',
    'City',
    'State',
    'Status',
    'Assigned RM',
    'KYC Status',
    'Agreement Status',
    'CMS Access',
    'APS Access',
    'Activation Date',
    'Created At',
  ];

  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

  const rows = apps.map((a) =>
    [
      a.referenceNumber,
      a.partnerId,
      a.model,
      a.fullName,
      a.organizationName,
      a.email,
      a.phone,
      a.whatsapp,
      a.city,
      a.state,
      a.status,
      a.assignedManager,
      a.kycStatus,
      a.agreementStatus,
      a.cmsAccessStatus,
      a.apsAccessStatus,
      a.activationDate,
      a.createdAt ? new Date(a.createdAt).toISOString() : '',
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="compare-degree-partners.csv"',
    },
  });
}
