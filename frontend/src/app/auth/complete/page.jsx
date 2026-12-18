import CompletePendingBooking from "@/components/auth/CompletePendingBooking";

export const metadata = {
  title: "Finishing your booking",
};

/** Landing page after Google sign-in: saves the booking the customer was confirming. */
export default function AuthCompletePage() {
  return (
    <main className="container">
      <CompletePendingBooking />
    </main>
  );
}
