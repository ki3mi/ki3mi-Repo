import { redirect } from "react-router";
import { SENDA_URL } from "~/lib/links";

// La web de Senda-AI vive en su propio proyecto; se conserva la ruta antigua.
export function loader() {
  return redirect(SENDA_URL, 302);
}
