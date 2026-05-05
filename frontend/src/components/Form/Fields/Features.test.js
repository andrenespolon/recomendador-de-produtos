import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Features from "./Features";

describe("Features", () => {
  const mockFeatures = ["Dark Mode", "API Access", "SSO"];
  const mockOnChange = jest.fn();

  test("deve renderizar todas as funcionalidades e marcar as selecionadas inicialmente", () => {
    render(
      <Features
        features={mockFeatures}
        selectedFeatures={["Dark Mode"]}
        onFeatureChange={mockOnChange}
      />,
    );

    expect(screen.getByLabelText("Dark Mode")).toBeChecked();
    expect(screen.getByLabelText("API Access")).not.toBeChecked();
  });

  test("deve adicionar uma funcionalidade à lista e disparar o callback", () => {
    render(
      <Features
        features={mockFeatures}
        selectedFeatures={["Dark Mode"]}
        onFeatureChange={mockOnChange}
      />,
    );

    const apiCheckbox = screen.getByLabelText("API Access");
    userEvent.click(apiCheckbox);

    expect(apiCheckbox).toBeChecked();
    expect(mockOnChange).toHaveBeenCalledWith(["Dark Mode", "API Access"]);
  });

  test("deve remover uma funcionalidade da lista ao clicar em uma já selecionada", () => {
    render(
      <Features
        features={mockFeatures}
        selectedFeatures={["Dark Mode", "SSO"]}
        onFeatureChange={mockOnChange}
      />,
    );

    const darkModeCheckbox = screen.getByLabelText("Dark Mode");
    userEvent.click(darkModeCheckbox);

    expect(darkModeCheckbox).not.toBeChecked();
    expect(mockOnChange).toHaveBeenCalledWith(["SSO"]);
  });
});
