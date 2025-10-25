import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import BirthDayForm from "@/app/_components/BirthDayForm";
import BirthdayList from "@/app/_components/BirthdayList";
import Fullname from "@/app/_components/Fullname";
import CommentTextarea from "@/app/_components/CommentTextarea";
import { BirthdayData } from "@/app/_types/types";

jest.mock("@/app/_actions/post", () => jest.fn());

describe("Birthday Form Components", () => {
  describe("Fullname Component", () => {
    it("renders fullname input", () => {
      render(<Fullname />);
      const input = screen.getByPlaceholderText("Nombre completo");
      expect(input).toBeInTheDocument();
    });

    it("allows valid characters (letras, tildes y espacios)", () => {
      render(<Fullname />);
      const input = screen.getByPlaceholderText("Nombre completo") as HTMLInputElement;
      
      fireEvent.change(input, { target: { value: "José María Nuñez" } });
      expect(input.value).toBe("José María Nuñez");
    });

    it("blocks invalid characters (numeros, simbolos)", () => {
      render(<Fullname />);
      const input = screen.getByPlaceholderText("Nombre completo") as HTMLInputElement;
      
      fireEvent.change(input, { target: { value: "Juan123!@#" } });
      expect(input.value).toBe("Juan");
    });
  });

  describe("CommentTextarea Component", () => {
    it("renders comment textarea", () => {
      render(<CommentTextarea />);
      const textarea = screen.getByPlaceholderText("Escribe tu mensaje aquí.");
      expect(textarea).toBeInTheDocument();
    });

    it("allows valid characters", () => {
      render(<CommentTextarea />);
      const textarea = screen.getByPlaceholderText("Escribe tu mensaje aquí.") as HTMLTextAreaElement;
      
      fireEvent.change(textarea, { target: { value: "Feliz cumpleaños 2024" } });
      expect(textarea.value).toBe("Feliz cumpleaños 2024");
    });

    it("blocks invalid characters like + and :", () => {
      render(<CommentTextarea />);
      const textarea = screen.getByPlaceholderText("Escribe tu mensaje aquí.") as HTMLTextAreaElement;
      
      fireEvent.change(textarea, { target: { value: "Test+:invalid" } });
      expect(textarea.value).toBe("Testinvalid");
    });

    it("allows punctuation marks", () => {
      render(<CommentTextarea />);
      const textarea = screen.getByPlaceholderText("Escribe tu mensaje aquí.") as HTMLTextAreaElement;
      
      fireEvent.change(textarea, { target: { value: "¿Hola? Sí (test)" } });
      expect(textarea.value).toBe("¿Hola? Sí (test)");
    });
  });

  describe("BirthdayList Component", () => {
    const mockBirthdays: BirthdayData[] = [
      {
        fullname: "Juan Pérez",
        dateOfBirth: "1990-05-15T00:00:00.000Z",
        comment: "Feliz cumpleaños",
      },
      {
        fullname: "María García",
        dateOfBirth: "1985-10-20T00:00:00.000Z",
        comment: "",
      },
    ];

    it("renders empty state when no birthdays", () => {
      render(<BirthdayList birthdays={[]} />);
      expect(screen.getByText("No hay cumpleaños guardados aún.")).toBeInTheDocument();
    });

    it("renders list of birthdays", () => {
      render(<BirthdayList birthdays={mockBirthdays} />);
      expect(screen.getByText("Juan Pérez")).toBeInTheDocument();
      expect(screen.getByText("María García")).toBeInTheDocument();
    });

    it("displays comments when present", () => {
      render(<BirthdayList birthdays={mockBirthdays} />);
      expect(screen.getByText("Feliz cumpleaños")).toBeInTheDocument();
    });
  });

  describe("BirthDayForm Component", () => {
    it("renders all form fields", () => {
      render(<BirthDayForm />);
      
      expect(screen.getByPlaceholderText("Nombre completo")).toBeInTheDocument();
      expect(screen.getByText("Date of birth")).toBeInTheDocument();
      expect(screen.getByPlaceholderText("Escribe tu mensaje aquí.")).toBeInTheDocument();
      expect(screen.getByText("Guardar")).toBeInTheDocument();
    });

    it("submit button exists and has correct type", () => {
      render(<BirthDayForm />);
      const submitButton = screen.getByText("Guardar");
      expect(submitButton).toHaveAttribute("type", "submit");
    });
  });
});
