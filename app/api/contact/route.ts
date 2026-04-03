import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  prenom: z.string().min(2),
  nom: z.string().min(2),
  email: z.string().email(),
  telephone: z.string().optional(),
  typeProjet: z.enum(["site-web", "saas", "crm", "marketing", "design", "autre"]),
  budget: z.enum(["moins-5000", "5000-15000", "15000-50000", "plus-50000", "a-definir"]),
  delai: z.enum(["urgent", "1-mois", "2-3-mois", "flexible"]),
  message: z.string().min(20),
});

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const data = contactSchema.parse(payload);

    // In production, send to CRM/email provider.
    console.log("Contact request", data);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
