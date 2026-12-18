import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";
import Contact from "@/pages/Contact";

export const Route = createFileRoute("/contact")({
  component: () => (
    <Layout>
      <Contact />
    </Layout>
  ),
});
