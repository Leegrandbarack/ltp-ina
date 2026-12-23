import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/vie-scolaire")({
  beforeLoad: () => {
    throw redirect({ to: "/a-propos", replace: true });
  },
});
