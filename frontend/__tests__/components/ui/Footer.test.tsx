import { render, screen } from "@testing-library/react";
import ImpressumPage from "@/app/impressum/page";
import { Footer } from "@/components/ui/Footer";

it("links to imprint, privacy policy and author site", () => {
  render(<Footer />);
  const href = (name: string) =>
    screen.getByRole("link", { name }).getAttribute("href");
  expect(href("Impressum")).toBe("/impressum");
  expect(href("Datenschutz")).toBe(
    "https://robert-kuebler.de/datenschutz.html#parlascanned",
  );
  expect(href("Robert Kübler")).toBe("https://robert-kuebler.de");
});

it("shows the current legal references and the footer on the imprint page", () => {
  const { container } = render(<ImpressumPage />);
  expect(
    screen.getByRole("heading", { name: /§ 18 Abs\. 2 MStV/ }),
  ).toBeInTheDocument();
  expect(container).toHaveTextContent(
    "Art. 8 Abs. 1 der Verordnung (EU) 2022/2065",
  );
  expect(container).not.toHaveTextContent(/§ 7 Abs\. 1|§§ 8 bis 10/);
  expect(screen.getByRole("link", { name: "Datenschutz" })).toBeInTheDocument();
});
