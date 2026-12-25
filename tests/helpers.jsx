import { render } from "@testing-library/react";
import { ReversProvider } from "../src/index.js";

export const show = ui => render(ui, { wrapper: ({ children }) => <ReversProvider>{children}</ReversProvider> });
