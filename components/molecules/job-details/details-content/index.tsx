import { data } from "./data";

export const DetailsContent = () => {
  return data.map((item, i) => (
    <section key={item.id} id={item.id} className="scroll-mt-32">
      <h2 className="text-brand-dark text-2xl font-bold sm:text-3xl">{item.title}</h2>
      <article
        className="text-muted [&_a]:text-brand [&_a:hover]:text-brand-dark [&_li]:marker:text-brand [&_strong]:text-ink _max-w-3xl mt-4 space-y-4 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
        dangerouslySetInnerHTML={{ __html: item.bodyRichText }}
      />
    </section>
  ));
};
