import { ModelsPageContent } from "../../components/models-page-content";
import { JsonLd } from "../../components/json-ld";
import { breadcrumbJsonLd, modelListJsonLd } from "../../lib/structured-data";
import { metadataForRoute } from "../../lib/metadata";

export const metadata = metadataForRoute("/models");

export default function ModelsPage() {
  return (
    <>
      <JsonLd data={modelListJsonLd()} />
      <JsonLd data={breadcrumbJsonLd("/", "/models", "Models")} />
      <ModelsPageContent />
    </>
  );
}
