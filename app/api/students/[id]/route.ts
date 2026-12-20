import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) {
  try {
    const {id} = await context.params; const body = await request.json(); const studentId = Number(id);
    if (!Number.isInteger(studentId) || studentId < 1) return NextResponse.json({error:"Invalid student id."},{status:400});
    const {name,email,department,year,status} = body;
    if (![name,email,department,year,status].every(v => typeof v === "string" && v.trim())) return NextResponse.json({error:"All fields are required."},{status:400});
    return NextResponse.json(await prisma.student.update({where:{id:studentId},data:{name:name.trim(),email:email.trim().toLowerCase(),department,year,status}}));
  } catch { return NextResponse.json({error:"Unable to update student. Check the ID and email."},{status:400}); }
}
export async function DELETE(_request: Request, context: Context) {
  try { const {id} = await context.params; const studentId=Number(id); if(!Number.isInteger(studentId)||studentId<1) return NextResponse.json({error:"Invalid student id."},{status:400}); await prisma.student.delete({where:{id:studentId}}); return NextResponse.json({success:true}); }
  catch { return NextResponse.json({error:"Unable to delete student."},{status:404}); }
}