import Link from "next/link";
import { Owl } from "@/components/Owl";
import { Page } from "@/components/Page";
import { Title } from "@/components/Title";

export default function NotFound() {
  return <Page><section className="band mint lost"><Owl className="draw" /><Title text="We looked everywhere." accent="No such page" /><Link className="btn dark" href="/">Back to home</Link></section></Page>;
}
