import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import Index from "@/pages/Index";

export const Route = createFileRoute("/")({
  component: () => (
    <Layout>
      <Index />
    </Layout>
  ),
});
