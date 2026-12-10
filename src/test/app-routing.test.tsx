import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as IndexRoute } from "@/routes/index";

describe("App routing & ELARA SST platform", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("renders the transparent ELARA SST logo and all ten activities", () => {
    const Page = IndexRoute.options.component!;
    const { container } = render(<Page />);

    const logos = screen.getAllByRole("img", { name: /ELARA SST/i });
    expect(logos.length).toBeGreaterThanOrEqual(2);
    expect(logos[0]?.getAttribute("src")).toBe("/images/logo-elara-sst.png");

    const sectionIds = [
      "perfil",
      "matriz",
      "pausas",
      "temporizador",
      "glosario",
      "video",
      "plano-3d",
      "taller",
      "puesto",
      "checklist",
    ];
    for (const id of sectionIds) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }

    expect(container.querySelector('source[src="/videos/elara-caso-sst.mp4"]')).not.toBeNull();
    expect(
      container.querySelector('img[src="/images/09_punto_ecologico_y_raee.jpg"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('img[src="/images/10_exterior_salidas_punto_encuentro.jpg"]'),
    ).not.toBeNull();
  });

  it("filters hazards, searches glossary, starts pauses, and toggles QA checklist", () => {
    const Page = IndexRoute.options.component!;
    render(<Page />);

    // Hazard matrix filter
    fireEvent.click(screen.getByRole("button", { name: "Bajo" }));
    expect(
      screen.getByText(/Iluminación desigual o reflejos en el escritorio/i),
    ).toBeInTheDocument();

    // Glossary search
    const searchInput = screen.getByLabelText(/Buscar término en el glosario SST/i);
    fireEvent.change(searchInput, { target: { value: "COPASST" } });
    expect(screen.getByText(/1 de 30 términos visibles/i)).toBeInTheDocument();

    // Active pauses
    const startButtons = screen.getAllByRole("button", { name: /Iniciar/i });
    fireEvent.click(startButtons[0]!);
    expect(screen.getByText(/Rutina en curso: Manos y muñecas/i)).toBeInTheDocument();

    // QA checklist
    fireEvent.click(screen.getByRole("button", { name: /Marcar todo/i }));
    expect(screen.getByText(/8 de 8 casillas marcadas/i)).toBeInTheDocument();
  });
});
