import { InfrastructureContent } from "../../components/infrastructure-content";
import { JsonLd } from "../../components/json-ld";
import { breadcrumbJsonLd } from "../../lib/structured-data";
import { metadataForRoute } from "../../lib/metadata";

export const metadata = metadataForRoute("/infrastructure");

export default function InfrastructurePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/", "/infrastructure", "GPU infrastructure")} />
      <InfrastructureContent />
    </>
  );
}
