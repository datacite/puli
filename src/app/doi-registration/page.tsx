import { DoiRegistrationForm } from "@/components/doi-registration/DoiRegistrationForm";

export const metadata = {
  title: "Create DOI (Form) | DataCite Metadata Dashboard",
  description: "Demo DOI registration form for the DataCite Metadata Dashboard",
};

export default function DoiRegistrationPage() {
  return (
    <main className="flex flex-col gap-4 max-w-6xl mx-auto w-full pb-16">
      <DoiRegistrationForm />
    </main>
  );
}
