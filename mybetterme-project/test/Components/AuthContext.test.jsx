import React from "react";
import { render, screen } from "@testing-library/react";
import { AuthContext } from "../../src/components/AuthContext"; 

describe("AuthContext", () => {
  it("provee valores por defecto y ejecuta logout", async () => {
    const TestComponent = () => {
      const context = React.useContext(AuthContext);

      React.useEffect(() => {
        context.logout();
      }, []);

      return (
        <div>
          <p>{context.user === null ? "No user" : "User present"}</p>
          <p>{context.loading ? "Loading..." : "Loaded"}</p>
        </div>
      );
    };

    render(<TestComponent />);
    expect(screen.getByText("No user")).toBeInTheDocument();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});
