import { render, screen } from "@testing-library/react";
import RecommendationList from "./RecommendationList";

describe("RecommendationList", () => {
  const mockRecommendations = [
    { name: "Recomendação 1" },
    { name: "Recomendação 2" },
    { name: "Recomendação 3" },
  ];

  test("deve exibir mensagem quando a lista estiver vazia", () => {
    render(<RecommendationList recommendations={[]} />);

    expect(
      screen.getByText(/nenhuma recomendação encontrada/i),
    ).toBeInTheDocument();

    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  test("deve renderizar a quantidade correta de recomendações", () => {
    render(<RecommendationList recommendations={mockRecommendations} />);

    const items = screen.getAllByRole("listitem");

    expect(items).toHaveLength(mockRecommendations.length);
    expect(screen.getByText("Recomendação 1")).toBeInTheDocument();
    expect(screen.getByText("Recomendação 3")).toBeInTheDocument();
  });

  test("deve exibir o título da seção", () => {
    render(<RecommendationList recommendations={[]} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveTextContent(/lista de recomendações/i);
  });
});
