import type { ReactElement } from "react";
import { expect, it } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";

import "~/index.css";
import { render } from "../../../test/render";
import { ThreadDetailsControl } from "../chat/ThreadDetailsControl";
import { Button } from "./button";

async function expectLayerPromotion(ui: ReactElement) {
  await using screen = await render(ui, { router: false });
  const button = screen.getByRole("button", { name: "Save" }).element();

  expect(getComputedStyle(button).willChange).toBe("auto");

  await userEvent.hover(button);
  await expect.poll(() => getComputedStyle(button).willChange).toBe("scale");

  await userEvent.unhover(button);
  await expect.poll(() => getComputedStyle(button).willChange).toBe("auto");

  await userEvent.tab();
  await expect.poll(() => getComputedStyle(button).willChange).toBe("scale");
}

it("promotes a Button layer only while it can press", async () => {
  await expectLayerPromotion(<Button>Save</Button>);
});

it("promotes a ThreadDetailsControl layer only while it can press", async () => {
  await expectLayerPromotion(<ThreadDetailsControl>Save</ThreadDetailsControl>);
});
