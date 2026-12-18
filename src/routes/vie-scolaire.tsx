import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import VieScolaire from "@/pages/VieScolaire";

export const Route = createFileRoute("/vie-scolaire")({
  component: () => (
    <Layout>
      <VieScolaire />
    </Layout>
  ),
});
