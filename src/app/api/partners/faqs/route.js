import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import PartnerFaq from '@/models/PartnerFaq';
import { DEFAULT_PARTNER_FAQS } from '@/lib/partnerDefaults';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const faqs = await PartnerFaq.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean();
    if (faqs.length === 0) {
      return NextResponse.json(DEFAULT_PARTNER_FAQS.map((f, i) => ({ ...f, _id: `default-${i}` })));
    }
    return NextResponse.json(faqs.map((f) => ({ ...f, _id: f._id.toString() })));
  } catch {
    return NextResponse.json(DEFAULT_PARTNER_FAQS.map((f, i) => ({ ...f, _id: `default-${i}` })));
  }
}
