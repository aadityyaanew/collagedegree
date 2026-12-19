import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import { getSessionStudent } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function PUT(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const body = await request.json();

    // Toggle saved course/college helper
    if (body.toggleSaveCourse) {
      const student = await Student.findById(session.studentId);
      if (!student) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      const slug = String(body.toggleSaveCourse);
      const exists = student.savedCourses.includes(slug);
      student.savedCourses = exists
        ? student.savedCourses.filter((c) => c !== slug)
        : [...student.savedCourses, slug];
      await student.save();
      return NextResponse.json({ savedCourses: student.savedCourses });
    }

    if (body.toggleSaveCollege) {
      const student = await Student.findById(session.studentId);
      if (!student) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      const cid = String(body.toggleSaveCollege);
      const exists = student.savedColleges.includes(cid);
      student.savedColleges = exists
        ? student.savedColleges.filter((c) => c !== cid)
        : [...student.savedColleges, cid];
      await student.save();
      return NextResponse.json({ savedColleges: student.savedColleges });
    }

    const allowed = {
      name: body.name,
      phone: body.phone,
      currentQualification: body.currentQualification,
      graduationBackground: body.graduationBackground,
      experienceYears: Number(body.experienceYears) || 0,
      targetRole: body.targetRole,
      careerObjective: body.careerObjective,
      preferredDegreeLevel: body.preferredDegreeLevel,
      preferredMode: body.preferredMode,
      budgetMax: Number(body.budgetMax) || 300000,
      skills: Array.isArray(body.skills)
        ? body.skills
        : String(body.skills || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      lastActiveAt: new Date(),
    };

    Object.keys(allowed).forEach((k) => {
      if (allowed[k] === undefined) delete allowed[k];
    });

    const updated = await Student.findByIdAndUpdate(
      session.studentId,
      { $set: allowed },
      { new: true }
    )
      .select('-passwordHash')
      .lean();

    return NextResponse.json({ success: true, student: { ...updated, _id: updated._id.toString() } });
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
