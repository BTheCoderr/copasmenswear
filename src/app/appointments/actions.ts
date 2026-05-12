"use server";

/**
 * Appointment intake — replace with email (e.g. Resend), CRM, or DB persistence.
 *
 * Netlify Forms: either use their Next.js runtime + form detection, or add a
 * static HTML twin of this form with data-netlify="true" posting to the same field names.
 */

export type AppointmentFormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };

export async function submitAppointment(
  _prev: AppointmentFormState,
  formData: FormData,
): Promise<AppointmentFormState> {
  const occasion = formData.get("occasion")?.toString().trim();
  const name = formData.get("name")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const preferredDate = formData.get("preferredDate")?.toString().trim();
  const preferredTime = formData.get("preferredTime")?.toString().trim();
  const notes = formData.get("notes")?.toString().trim() ?? "";
  const weddingPartySize = formData.get("weddingPartySize")?.toString().trim() ?? "";
  const eventDate = formData.get("eventDate")?.toString().trim() ?? "";

  if (!occasion || !name || !phone || !email || !preferredDate || !preferredTime) {
    return {
      status: "error",
      message: "Please complete each required field — we’ll handle the rest with care.",
    };
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return { status: "error", message: "A valid email helps us confirm your visit." };
  }

  // Simulate hand-off (swap for real integration)
  await new Promise((r) => setTimeout(r, 750));

  if (process.env.NODE_ENV === "development") {
    console.info("[Copa's Men Wear appointment intake]", {
      occasion,
      name,
      phone,
      email,
      preferredDate,
      preferredTime,
      notes,
      weddingPartySize,
      eventDate,
    });
  }

  return { status: "success" };
}
