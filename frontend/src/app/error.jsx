"use client";

import StatusPage from "@/components/layout/StatusPage/StatusPage";
import Button from "@/components/ui/Button/Button";

/** Catches unexpected errors in any page below the root layout. */
export default function ErrorPage({ reset }) {
  return (
    <StatusPage title="Something went wrong" message="Please try again in a moment.">
      <Button onClick={reset}>Try again</Button>
    </StatusPage>
  );
}
