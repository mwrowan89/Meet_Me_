import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

// The Google Maps script can't load in jsdom, so render children directly.
vi.mock("@react-google-maps/api", () => ({
  LoadScript: ({ children }) => children,
  GoogleMap: ({ children }) => <div data-testid="google-map">{children}</div>,
  Marker: () => null,
}));

test("renders the home page with the Meet Me @ brand", async () => {
  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );
  expect(await screen.findByText("Meet Me @")).toBeInTheDocument();
});
