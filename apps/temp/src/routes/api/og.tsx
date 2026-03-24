import { createFileRoute } from "@tanstack/react-router";
import { ImageResponse } from "@takumi-rs/image-response";

export const Route = createFileRoute("/api/og")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const searchParams = Object.fromEntries(url.searchParams.entries()) as {
            title?: string;
            description?: string;
        };
        const { title, description } = searchParams;
        const fontResponse = await fetch(
          "https://cdn.jsdelivr.net/npm/typeface-inter@3.15.1/Inter%20Web/Inter.var.woff2"
        );
        const fontData = await fontResponse.arrayBuffer();

        return new ImageResponse(
          <div tw="flex flex-col gap-2">
            <div>Title: {title}</div>
            <div>Description: {description}</div>
          </div>,
          {
            height: 630,
            width: 1200,
            fonts: [
              {
                name: "Inter",
                data: fontData,
                style: "normal",
                weight: 400,
              },
            ],
          },
        );
      },
    },
  },
});