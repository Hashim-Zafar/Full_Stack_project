import { ROUTES } from "@/config/routes";
import StatusPage from "@/components/layout/StatusPage/StatusPage";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";

export default function NotFound() {
  return (
    <StatusPage title="Page not found" message="The page you’re looking for doesn’t exist or is no longer available.">
      <ArrowLink href={ROUTES.home} variant="solid">
        Back to home
      </ArrowLink>
    </StatusPage>
  );
}
