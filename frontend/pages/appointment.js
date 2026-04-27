import { useState } from "react";

import Navbar from "../components/Navbar";
import { createAppointment, getAuthSession } from "../services/api";

export default function AppointmentPage() {
  const [form, setForm] = useState({
    date: "",
    time: "",
    fullName: "",
    email: "",
    phone: "",
    doctor: "",
    appointmentType: "",
    reason: "",
    symptoms: "",
    history: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();

    try {
      setError("");
      const session = getAuthSession();
      if (!session?.user?.id) {
        setError("Please sign up or sign in first so your appointment is linked to your account.");
        return;
      }

      const dateTime = `${form.date}T${form.time || "09:00"}:00`;
      const issue = [
        `${form.appointmentType}`,
        `Reason: ${form.reason}`,
        `Symptoms: ${form.symptoms}`,
        `History: ${form.history}`
      ].join(" | ");

      await createAppointment({
        user_id: session.user.id,
        date: dateTime,
        doctor: form.doctor || "General OPD",
        issue
      });

      setSuccess({ ...form, dateTime });
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create appointment");
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-[1300px] px-6 py-14">
          <div className="rounded-3xl border border-primary/20 bg-card p-10 text-center shadow-lg md:p-14">
            <p className="text-base font-semibold tracking-wide text-accent md:text-xl">MEDICAL CARE</p>
            <h1 className="mt-3 font-display text-3xl font-bold text-textMain md:text-4xl">Schedule Your Medical Appointment</h1>
            <div className="mt-6 text-7xl text-mint">✓</div>
            <h2 className="mt-1 text-4xl font-semibold text-textMain md:text-5xl">Appointment Scheduled</h2>
            <p className="mx-auto mt-4 max-w-5xl text-2xl text-textSecondary md:text-[2rem]">
              Your appointment with {success.doctor} has been successfully scheduled for {success.date} at {success.time}.
            </p>
            <p className="mt-3 text-2xl text-textSecondary md:text-[2rem]">Appointment Type: {success.appointmentType}</p>
            <p className="mx-auto mt-8 max-w-5xl text-2xl text-textSecondary md:text-[2rem]">
              We&apos;ll send a confirmation email to {success.email}. If you need to make any changes, please contact our office.
            </p>
            <button
              onClick={() => setSuccess(null)}
              className="mt-9 rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-3 text-xl font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 md:text-2xl"
            >
              Schedule Another
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-[760px] px-4 py-10">
        <form onSubmit={submit} className="rounded-2xl border border-primary/20 bg-card p-8 shadow-lg">
          <p className="text-base font-semibold text-accent md:text-lg">MEDICAL CARE</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-textMain md:text-4xl">Schedule Your Medical Appointment</h1>
          {error && <p className="mt-4 text-xl text-red-500">{error}</p>}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-lg text-textMain md:text-xl">
              Date*
              <input type="date" required value={form.date} onChange={(e) => update("date", e.target.value)} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain focus:border-accent focus:outline-none transition-all duration-300" />
            </label>
            <label className="text-lg text-textMain md:text-xl">
              Time*
              <input type="time" required value={form.time} onChange={(e) => update("time", e.target.value)} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain focus:border-accent focus:outline-none transition-all duration-300" />
            </label>
          </div>

          <label className="mt-4 block text-lg text-textMain md:text-xl">
            Full Name*
            <input required value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Enter your full name" className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
            <p className="hint-blur mt-1 text-xs text-textSecondary">Example: Abc Name</p>
          </label>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="text-lg text-textMain md:text-xl">
              Email*
              <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="Enter your email address" className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: name@example.com</p>
            </label>
            <label className="text-lg text-textMain md:text-xl">
              Phone Number*
              <input required value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Enter your phone number" className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: 9879456123</p>
            </label>
          </div>

          <label className="mt-4 block text-lg text-textMain md:text-xl">
            Select Doctor*
            <select required value={form.doctor} onChange={(e) => update("doctor", e.target.value)} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain focus:border-accent focus:outline-none transition-all duration-300">
              <option value="" disabled className="bg-background">Choose a doctor</option>
              <option className="bg-background">Dr. Williams - Pediatrics</option>
              <option className="bg-background">Dr. Shah - General Medicine</option>
              <option className="bg-background">Dr. Patel - Cardiology</option>
            </select>
          </label>

          <label className="mt-4 block text-lg text-textMain md:text-xl">
            Appointment Type*
            <select required value={form.appointmentType} onChange={(e) => update("appointmentType", e.target.value)} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain focus:border-accent focus:outline-none transition-all duration-300">
              <option value="" disabled className="bg-background">Choose appointment type</option>
              <option className="bg-background">New Patient Consultation</option>
              <option className="bg-background">Follow-up</option>
              <option className="bg-background">Urgent Care</option>
            </select>
          </label>

          <label className="mt-4 block text-lg text-textMain md:text-xl">
            Reason for Visit
            <textarea value={form.reason} onChange={(e) => update("reason", e.target.value)} placeholder="Describe your reason for visit" rows={2} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
            <p className="hint-blur mt-1 text-xs text-textSecondary">Example: Not feeling well</p>
          </label>

          <label className="mt-4 block text-lg text-textMain md:text-xl">
            Current Symptoms
            <textarea value={form.symptoms} onChange={(e) => update("symptoms", e.target.value)} placeholder="List your symptoms" rows={2} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
            <p className="hint-blur mt-1 text-xs text-textSecondary">Example: cold, fever</p>
          </label>

          <label className="mt-4 block text-lg text-textMain md:text-xl">
            Brief Medical History
            <textarea value={form.history} onChange={(e) => update("history", e.target.value)} placeholder="Add any relevant medical history" rows={2} className="mt-1 w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
            <p className="hint-blur mt-1 text-xs text-textSecondary">Example: allergies, prior treatment</p>
          </label>

          <button type="submit" className="mt-6 w-full rounded-lg bg-gradient-to-r from-primary to-accent py-3 text-lg font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 md:text-xl">
            Schedule Appointment
          </button>
        </form>
      </main>
    </div>
  );
}
