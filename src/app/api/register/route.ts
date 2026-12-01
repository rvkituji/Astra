import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import bcrypt from "bcryptjs";
import { z } from "zod";

const registrationSchema = z.object({
  firstName: z.string().trim().min(2),
  lastName: z.string().trim().min(2),
  email: z.email(),
  password: z.string().min(8),
  phoneNumber: z.string().min(8),
  dateOfBirth: z.string().min(1),
  profileImage: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = registrationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid registration information." },
        { status: 400 },
      );
    }

    const passwordHash = await bcrypt.hash(result.data.password, 12);

    const registration = {
      id: crypto.randomUUID(),
      firstName: result.data.firstName,
      lastName: result.data.lastName,
      email: result.data.email,
      passwordHash,
      phoneNumber: result.data.phoneNumber,
      dateOfBirth: result.data.dateOfBirth,
      profileImage: result.data.profileImage,
      createdAt: new Date().toISOString(),
    };

    const blob = await put(
      `registrations/${registration.id}.json`,
      JSON.stringify(registration),
      {
        access: "private",
        contentType: "application/json",
        token: process.env.BLOB_READ_WRITE_TOKEN,
      },
    );

    return NextResponse.json({
      success: true,
      registrationId: registration.id,
      pathname: blob.pathname,
    });
  } catch (error) {
    console.error("Registration failed:", error);

    return NextResponse.json(
      { error: "Could not save registration." },
      { status: 500 },
    );
  }
}
