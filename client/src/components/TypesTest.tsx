

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

type PartialUser = {
  [K in keyof User]?: User[K];
};

type Keys = {
  name: keyof User;
};

const field: Keys[] = [{ name: "name" }, { name: "age" }, { name: "isAdmin" }];

const games = {
  name: "sekiro",
  age: 30,
  price: 150.34,
  isBuyable: true,
};
type Types = typeof games;

type Keys2 = keyof Types;

const field2: Types = {
  name: "Doom",
  age: 40,
  price: 60,
  isBuyable: false,
};

const field3: Keys2 = "name";

type typeOfFields = {
  name: Keys2;
};

const field4: typeOfFields[] = [{ name: "name" }];

type typeOfFields2 = [Keys2];

const something: typeOfFields2 = ["name"];

type Props = {
  name: string;
  gender: "male" | "female";
  salary?: number;
  weight?: number;
};
type Props1 = {
  name: string;
} & (
  | {
      gender: "male";
      salary: number;
    }
  | {
      gender: "female";
      weight: number;
    }
);

type Props2 = {
  name: string;
} & (MaleProps | FemaleProps);

type FemaleProps = {
  gender: "male";
  salary: number;
};

type MaleProps = {
  gender: "female";
  weight: number;
};



const TypesTest = ({name, gender} :Props2) => {
    console.log("name : ", name)
    console.log("gender :", gender)

  return (
    <div>TypesTest</div>
  )
}

export default TypesTest

export const TypesTest2 = (props :Props2) => {
    console.log("after TypesTest2 🎉🎉🎉 👇")
    console.log("TypesTest2 name : ", props.name)
    console.log("TypesTest2 gender :", props.gender)
    // console.log("TypesTest2 gender :", props.salary) // cant get salary , we age getting error

    

  return (
    <div>TypesTest2</div>
  )
}


export const TypesTest3 = (props :Props2) => {
    console.log("after TypesTest3 🎉🎉🎉 👇")
    console.log("TypesTest3 name : ", props.name)
    // but we can do is 

    if (props.gender === "male") {
        console.log(props.salary)
    } else if (props.gender === 'female') {
                console.log(props.weight)

    }
    

  return (
    <div>TypesTest3</div>
  )
}
// <T> this calls generic
type ApiResponse<T> =
| {status: 'success'; data: T; timestamp: Date} 
| {status: 'error'; message: string; timestamp: Date}

const response1: ApiResponse<number> = {
    status: 'success',
    data: 1000,
    timestamp: new Date()
}

const response2: ApiResponse<number> = {
    status: 'error',
    // can't use data, because status error, but still the type of data is number , but we don't have data in error , so what ever , it don't matter
    message: "There are an error",
    timestamp: new Date()
}