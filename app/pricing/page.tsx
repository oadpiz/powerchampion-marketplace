import { PricingPageContent } from "../../components/pricing-page-content";
import { JsonLd } from "../../components/json-ld";
import { metadataForRoute } from "../../lib/metadata";
import { breadcrumbJsonLd } from "../../lib/structured-data";

export const metadata = metadataForRoute("/pricing");

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/", "/pricing", "Pricing")} />
      <PricingPageContent />
    </>
  );
}
