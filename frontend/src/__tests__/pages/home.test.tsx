import { HomeView } from "@/components/views/home-view";
import { render } from "@testing-library/react";

// Mock des composants enfants
jest.mock("@/components/home/timezone-list", () => {
  return {
    TimezoneList: () => (
      <div data-testid="timezone-list">TimezoneList Mock</div>
    ),
  };
});

jest.mock("@/components/home/add-timezone-dialog", () => {
  return {
    AddTimezoneDialog: () => (
      <div data-testid="add-dialog">AddTimezoneDialog Mock</div>
    ),
  };
});

jest.mock("@/components/home/edit-timezone-dialog", () => {
  return {
    EditTimezoneDialog: () => (
      <div data-testid="edit-dialog">EditTimezoneDialog Mock</div>
    ),
  };
});

jest.mock("@/components/home/timezone-detail-dialog", () => {
  return {
    TimezoneDetailDialog: () => (
      <div data-testid="detail-dialog">TimezoneDetailDialog Mock</div>
    ),
  };
});

describe("HomeView", () => {
  it("devrait rendre tous les composants principaux", () => {
    const { container } = render(<HomeView />);

    expect(
      container.querySelector('[data-testid="timezone-list"]')
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-testid="add-dialog"]')
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-testid="edit-dialog"]')
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-testid="detail-dialog"]')
    ).toBeInTheDocument();
  });

  it("devrait correspondre au snapshot", () => {
    const { container } = render(<HomeView />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
