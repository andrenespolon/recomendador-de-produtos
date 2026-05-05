import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RecommendationType from "./RecommendationType";

describe("Componente RecommendationType", () => {
  test("deve chamar onRecommendationTypeChange com o valor correto ao selecionar", () => {
    const mockOnChange = jest.fn();

    render(<RecommendationType onRecommendationTypeChange={mockOnChange} />);

    const radioSingle = screen.getByDisplayValue("SingleProduct");
    const radioMultiple = screen.getByDisplayValue("MultipleProducts");

    userEvent.click(radioSingle);
    expect(mockOnChange).toHaveBeenCalledWith("SingleProduct");

    userEvent.click(radioMultiple);
    expect(mockOnChange).toHaveBeenCalledWith("MultipleProducts");
  });

  test("deve garantir que os inputs de radio tenham o mesmo nome (mesmo grupo)", () => {
    render(<RecommendationType onRecommendationTypeChange={() => {}} />);

    const radioSingle = screen.getByDisplayValue("SingleProduct");
    const radioMultiple = screen.getByDisplayValue("MultipleProducts");

    expect(radioSingle).toHaveAttribute("name", "recommendationType");
    expect(radioMultiple).toHaveAttribute("name", "recommendationType");
  });
});
