import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import Actualites from "@/pages/Actualites";

export const Route = createFileRoute("/actualites")({
  component: () => (
    <Layout>
      <Actualites />
    </Layout>
  ),
});
