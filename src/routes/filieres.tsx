import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import Filieres from "@/pages/Filieres";

export const Route = createFileRoute("/filieres")({
  component: () => (
    <Layout>
      <Filieres />
    </Layout>
  ),
});
