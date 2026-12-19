import { NextResponse } from 'next/server';
import zlib from 'zlib';
import { getSessionStudent } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

/**
 * Pure-Node fallback PDF text extractor for standard text-based PDFs
 * (inflates FlateDecode streams and extracts BT...ET text operators).
 */
function extractPdfTextFallback(buffer) {
  const chunks = [];
  const rawLatin = buffer.toString('latin1');

  // Scan for stream ... endstream blocks
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match;
  while ((match = streamRegex.exec(rawLatin)) !== null) {
    const streamStr = match[1];
    const streamBuf = Buffer.from(streamStr, 'latin1');
    let textContent = '';

    try {
      const inflated = zlib.inflateSync(streamBuf);
      textContent = inflated.toString('latin1');
    } catch {
      textContent = streamStr;
    }

    // Extract text inside parentheses (...) from Tj / TJ operators
    const parenRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g;
    let pMatch;
    while ((pMatch = parenRegex.exec(textContent)) !== null) {
      const cleaned = pMatch[1]
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, ' ')
        .replace(/\\t/g, ' ')
        .replace(/\\\(/g, '(')
        .replace(/\\\)/g, ')')
        .replace(/\\\\/g, '\\')
        .replace(/[^\x20-\x7E\n]/g, ' ');
      if (cleaned.trim()) chunks.push(cleaned);
    }
  }

  return chunks
    .join(' ')
    .replace(/\s+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export async function POST(request) {
  try {
    const session = await getSessionStudent();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File must be smaller than 5 MB.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const name = String(file.name || '').toLowerCase();

    if (name.endsWith('.txt') || name.endsWith('.md')) {
      return NextResponse.json({ text: buffer.toString('utf8').trim() });
    }

    if (!name.endsWith('.pdf') && file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Please upload a PDF or .txt file.' }, { status: 400 });
    }

    const text = extractPdfTextFallback(buffer);

    if (!text || text.length < 20) {
      return NextResponse.json(
        {
          error:
            'This PDF appears to be scanned/image-only or encrypted. Please upload a text-based PDF or .txt file, or paste your resume text.',
        },
        { status: 422 }
      );
    }

    return NextResponse.json({ text: text.slice(0, 15000) });
  } catch (error) {
    console.error('PDF parse error:', error);
    return NextResponse.json(
      { error: 'Failed to parse resume file. Please try a .txt file or paste text.' },
      { status: 500 }
    );
  }
}
