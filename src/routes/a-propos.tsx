import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import APropos from "@/pages/APropos";

export const Route = createFileRoute("/a-propos")({
  component: () => (
    <Layout>
      <APropos />
    </Layout>
  ),
});
