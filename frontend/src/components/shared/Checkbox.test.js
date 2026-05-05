import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Checkbox from "./Checkbox";

describe("Checkbox", () => {
  test("deve renderizar o checkbox com o label correto", () => {
    render(<Checkbox>Checkbox test</Checkbox>);

    const checkbox = screen.getByLabelText(/Checkbox test/i);
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute("type", "checkbox");
  });

  test("deve alternar o estado quando clicado", async () => {
    render(<Checkbox>Marcar opção</Checkbox>);

    const checkbox = screen.getByLabelText(/marcar opção/i);

    expect(checkbox).not.toBeChecked();

    userEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  test("deve repassar props adicionais para o input", () => {
    const handleChange = jest.fn();

    render(
      <Checkbox onChange={handleChange} data-testid="check-input" name="termos">
        Checkbox test
      </Checkbox>,
    );

    const checkbox = screen.getByTestId("check-input");
    expect(checkbox).toHaveAttribute("name", "termos");
  });
});
