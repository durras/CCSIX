type CallToActionProps = {
  title: string;
  description: string;
};

export default function CallToAction({ title, description }: CallToActionProps) {
  return (
    <section className="px-6 pb-16 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl rounded-3xl bg-primary-800 p-10 lg:p-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 leading-relaxed text-primary-100">{description}</p>
        </div>
      </div>
    </section>
  );
}
