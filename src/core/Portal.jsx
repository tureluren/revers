import { createPortal } from "react-dom";
import { useRevers } from "./provider.jsx";

// Draws its children at the end of the app, above everything else.
// Portal :: { children :: Node | Undefined } -> ReactElement
export const Portal = ({ children }) => {
  const { portal } = useRevers();
  return createPortal(children, portal ?? document.body);
};
