type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/** Datos estructurados. Se serializan en servidor; no llegan como script externo. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
