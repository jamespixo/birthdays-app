import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Fullname = () => {
  const [name, setName] = useState("");
  return (
    <>
      <Label htmlFor="fullname" className="px-|1">
        Nombre completo
      </Label>
      <Input
        id="fullname"
        name="fullname"
        type="text"
        placeholder="Nombre completo"
        required
        value={name}
        onChange={(e) => {
          const value = e.target.value.replace(/[^\p{L}\s]/gu, "");
          setName(value);
        }}
      />
    </>
  );
};

export default Fullname;
