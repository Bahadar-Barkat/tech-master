import { revalidatePath } from "next/cache";

/** Invalidate all public storefront pages that list products. */
export function revalidateStorefront() {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/laptops");
  revalidatePath("/computers");
  revalidatePath("/accessories");
  revalidatePath("/displays");
  revalidatePath("/services");
}
