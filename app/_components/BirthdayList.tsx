import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BirthdayData } from "../_types/types";
import { format, differenceInYears } from "date-fns";

interface BirthdayListProps {
  birthdays: BirthdayData[];
}

const BirthdayList = ({ birthdays }: BirthdayListProps) => {
  if (birthdays.length === 0) {
    return (
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Cumpleaños guardados</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center">
            No hay cumpleaños guardados aún.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    // agregar que para pantallas md sea solamente una tarjeta por fila
    <div className="flex flex-wrap gap-4 w-full justify-center">
      {birthdays.map((birthday, index) => (
        <Card key={index} className="border-2 w-full lg:w-1/4 md:w-1/3 sm:w-1/2">
          <CardContent className="pt-6 flex justify-between items-start">
            <div className="space-y-2 flex-1">
              <div>
                <h3 className="font-semibold text-lg">{birthday.fullname}</h3>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(birthday.dateOfBirth), 'dd/MM/yyyy')}, Edad: {differenceInYears(new Date(), new Date(birthday.dateOfBirth))}
                </p>
              </div>
              {birthday.comment && (
                <p className="bg-muted p-3 rounded-md text-sm">
                  {birthday.comment}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default BirthdayList;
