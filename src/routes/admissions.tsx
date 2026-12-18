import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import Admissions from "@/pages/Admissions";

export const Route = createFileRoute("/admissions")({
  component: () => (
    <Layout>
      <Admissions />
    </Layout>
  ),
});
