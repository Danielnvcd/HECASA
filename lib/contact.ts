import { services } from "./services";

export type ContactState = {
  status: "idle" | "ok" | "error";
  message: string;
  /** Errores por campo, para marcarlos en el formulario. */
  errors: Record<string, string>;
  /** Valores enviados, para no vaciar el formulario cuando algo falla. */
  values: Record<string, string>;
};

export const initialContactState: ContactState = {
  status: "idle",
  message: "",
  errors: {},
  values: {},
};

export const projectTypes: string[] = [
  ...services.map((service) => service.title),
  "Otro",
];
