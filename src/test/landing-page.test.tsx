import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

const FORM_URL = "https://forms.gle/m1XK9DDPANNG5Vkr5";

describe("Landing page oficinas", () => {
  it("shows the four January 2027 workshops with date, theme and host", () => {
    render(<Index />);

    for (const text of [
      "18/01/2027",
      "19/01/2027",
      "20/01/2027",
      "21/01/2027",
      "Robótica com simuladores",
      "Leitura",
      "Etiqueta",
      "Ouvir Música",
      "Alex Martins dos Santos",
      "Lucy Araújo",
      "Vanessa Santiago",
      "Santiago Dias",
    ]) {
      expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    }
  });

  it("offers the four requested topics as links to their workshops", () => {
    render(<Index />);

    const links = screen.getAllByRole("link", { name: /^Ver oficina de/ });
    expect(links.map((link) => link.textContent?.replace("→", "").trim())).toEqual([
      "Robótica",
      "Música",
      "Leitura",
      "Etiqueta",
    ]);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#oficina-robotica",
      "#oficina-musica",
      "#oficina-leitura",
      "#oficina-etiqueta",
    ]);
  });

  it("no longer shows unrelated hobby options", () => {
    const { baseElement } = render(<Index />);

    expect(baseElement.textContent).not.toMatch(/Macramê|Cozinhar|Ver um filme|Cuidar de um jardim/);
  });

  it("no longer shows the 10 de dezembro date", () => {
    const { baseElement } = render(<Index />);

    expect(baseElement.textContent).not.toMatch(/10 de dezembro|10 dez|dezembro de 2026/);
  });

  it("presents a meeting across the four workshops, not only robotics", () => {
    render(<Index />);

    for (const phrase of [
      /montar e testar um robô na tela/,
      /descobrir músicas novas/,
      /escolher um livro que dê vontade de ler/,
      /se sair bem em uma situação do dia a dia/,
    ]) {
      expect(screen.getAllByText(phrase).length).toBeGreaterThan(0);
    }

    expect(screen.queryByRole("heading", { name: /na oficina de robótica/i })).toBeNull();
  });

  it("shows the 19h start time on every workshop card", () => {
    render(<Index />);

    for (const theme of ["Robótica com simuladores", "Leitura", "Etiqueta", "Ouvir Música"]) {
      const card = screen.getByRole("heading", { name: theme }).closest("li");
      expect(card?.textContent).toContain("às 19h");
    }

    expect(screen.getAllByText(/sempre às 19h/).length).toBeGreaterThan(0);
  });

  it("opens every sign-up link in a new tab to the external form", () => {
    render(<Index />);

    const links = screen.getAllByRole("link", { name: /inscreva-se/i });
    expect(links.length).toBeGreaterThanOrEqual(4);

    for (const link of links) {
      expect(link).toHaveAttribute("href", FORM_URL);
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("says the sign-up also gives an e-book about how hobbies do us good", () => {
    render(<Index />);

    expect(screen.getAllByText(/e-book sobre como os hobbies podem nos fazer bem/i).length).toBeGreaterThanOrEqual(2);
  });
});
