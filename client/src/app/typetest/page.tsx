import TypesTest, { TypesTest2, TypesTest3 } from "@/components/TypesTest";
import React from "react";

const Test = () => {
  const person = { name: "Bro", age: 21 };

  if (person) {
    console.log("This is inside curly braces", person.name); // works perfectly
  }

  return (
    <div>
      <TypesTest name="sekiro" salary={34} gender="male" />
      <TypesTest2 name="sekiro" salary={500} gender="male" />
      <TypesTest3 name="Snake" salary={3403249852034985} gender="male" />
    </div>
  );
};

export default Test;
