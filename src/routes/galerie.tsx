import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import Galerie from "@/pages/Galerie";

export const Route = createFileRoute("/galerie")({
  component: () => (
    <Layout>
      <Galerie />
    </Layout>
  ),
});
