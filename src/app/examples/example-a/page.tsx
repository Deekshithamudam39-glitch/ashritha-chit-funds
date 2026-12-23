import type {Metadata} from "next"; import {PageIntro} from "@/components/Site"; import {ExampleCalculator} from "@/components/Examples";
export const metadata:Metadata={title:"Example A"};
export default function ExamplePage(){return <div className="container section"><PageIntro eyebrow="Fictional financial illustration" title="Example A" description="Review the sample figures, adjust the illustrative discount and reset the original values. This example is educational only."/><div className="mt-12"><ExampleCalculator initialId="example-a"/></div></div>}
