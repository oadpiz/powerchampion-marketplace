import { CompanyContent } from "../../components/company-content";
import { JsonLd } from "../../components/json-ld";
import { breadcrumbJsonLd } from "../../lib/structured-data";
import { metadataForRoute } from "../../lib/metadata";

export const metadata = metadataForRoute("/company");

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/", "/company", "Company")} />
      <CompanyContent />
    </>
  );
}
