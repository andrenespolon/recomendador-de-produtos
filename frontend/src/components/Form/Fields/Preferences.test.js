import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Preferences from "./Preferences";

describe("Features", () => {
  const mockPreferences = ["Dark Mode", "API Access", "SSO"];
  const mockOnChange = jest.fn();

  test("deve renderizar todas as prefenrências e marcar as selecionadas inicialmente", () => {
    render(
      <Preferences
        preferences={mockPreferences}
        selectedPreferences={["Dark Mode"]}
        onPreferenceChange={mockOnChange}
      />,
    );

    expect(screen.getByLabelText("Dark Mode")).toBeChecked();
    expect(screen.getByLabelText("API Access")).not.toBeChecked();
  });

  test("deve adicionar uma preferência à lista e disparar o callback", () => {
    render(
      <Preferences
        preferences={mockPreferences}
        selectedPreferences={["Dark Mode"]}
        onPreferenceChange={mockOnChange}
      />,
    );

    const apiCheckbox = screen.getByLabelText("API Access");
    userEvent.click(apiCheckbox);

    expect(apiCheckbox).toBeChecked();
    expect(mockOnChange).toHaveBeenCalledWith(["Dark Mode", "API Access"]);
  });

  test("deve remover uma preferência da lista ao clicar em uma já selecionada", () => {
    render(
      <Preferences
        preferences={mockPreferences}
        selectedPreferences={["Dark Mode", "SSO"]}
        onPreferenceChange={mockOnChange}
      />,
    );

    const darkModeCheckbox = screen.getByLabelText("Dark Mode");
    userEvent.click(darkModeCheckbox);

    expect(darkModeCheckbox).not.toBeChecked();
    expect(mockOnChange).toHaveBeenCalledWith(["SSO"]);
  });
});
