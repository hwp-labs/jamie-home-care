import { PropsWithChildren } from "react";
import { data } from "./data";

export const Container = ({ children }: PropsWithChildren) => (
  <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4">{children}</div>
);

export const TableOfContents = () => {
  return (
    <aside className="lg:col-span-1">
      <nav aria-label="On this page" className="lg:sticky lg:top-32">
        <h2 className="text-brand-dark text-lg font-semibold">On this page</h2>
        <ol className="bg-brand-soft mt-4 space-y-4 rounded-2xl p-6 text-base">
          {data.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="hover:text-brand hover:underline">
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
};

export const Content = () => {
  return (
    <div className="lg:col-span-3">
      <div className="space-y-12">
        {data.map((item, i) => (
          <section key={item.id} id={item.id} className="scroll-mt-32">
            <h2 className="text-brand-dark text-2xl font-bold sm:text-3xl">{item.title}</h2>
            <article
              className="text-muted [&_a]:text-brand [&_a:hover]:text-brand-dark [&_li]:marker:text-brand [&_strong]:text-ink _max-w-3xl mt-4 space-y-4 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
              dangerouslySetInnerHTML={{ __html: item.bodyRichText }}
            />
          </section>
        ))}
      </div>
    </div>
  );
};
