import BirthDayForm from "./_components/BirthDayForm";
import BirthdayList from "./_components/BirthdayList";
import get from "./_actions/get";

export default async function Home() {
  const birthdays = await get();

  return (
    <div className="flex flex-col gap-8 justify-center items-center min-h-screen w-screen py-8 px-4">
      <h1 className="text-2xl font-bold">Formulario de cumpleaños</h1>
      <BirthDayForm />
      <BirthdayList birthdays={birthdays} />
    </div>
  );
}
