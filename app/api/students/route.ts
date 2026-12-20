import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET() {
  try { return NextResponse.json(await prisma.student.findMany({ orderBy: { createdAt: "desc" } })); }
  catch { return NextResponse.json({ error: "Database unavailable. Check DATABASE_URL and run migrations." }, { status: 503 }); }
}
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, department, year, status } = body;
    if (![name,email,department,year,status].every(v => typeof v === "string" && v.trim())) return NextResponse.json({error:"All fields are required."},{status:400});
    const student = await prisma.student.create({ data: { name:name.trim(), email:email.trim().toLowerCase(), department, year, status } });
    return NextResponse.json(student,{status:201});
  } catch (error) {
    const duplicate = typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
    return NextResponse.json({error:duplicate?"This email is already registered.":"Unable to create student."},{status:duplicate?409:500});
  }
}