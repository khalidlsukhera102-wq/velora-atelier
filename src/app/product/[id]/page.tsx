import { redirect } from "next/navigation";

interface Props {
  params: {
    id: string;
  };
}

export default function ProductAliasRedirect({ params }: Props) {
  redirect(`/products/${params.id}`);
}
