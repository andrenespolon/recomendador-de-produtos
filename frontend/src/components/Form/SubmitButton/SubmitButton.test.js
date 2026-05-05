import { render, screen } from "@testing-library/react";
import SubmitButton from "./SubmitButton";

describe("Componente SubmitButton", () => {
  test("deve renderizar o botão com o texto passado via prop", () => {
    const textoBotao = "Enviar Cadastro";
    render(<SubmitButton text={textoBotao} />);

    const button = screen.getByRole("button", { name: /enviar cadastro/i });

    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent(textoBotao);
  });

  test('deve possuir o atributo type="submit"', () => {
    render(<SubmitButton text="Salvar" />);

    const button = screen.getByRole("button", { name: /salvar/i });

    expect(button).toHaveAttribute("type", "submit");
  });

  test("deve conter as classes de estilo básicas", () => {
    render(<SubmitButton text="Estilizado" />);

    const button = screen.getByRole("button", { name: /estilizado/i });

    expect(button).toHaveClass("bg-blue-500");
    expect(button).toHaveClass("rounded");
  });
});
