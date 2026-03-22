type Address = {
  street: string
  city: string
}

type Person = {
  name: string
  age: number
  isStudent: boolean
  address?: Address // ? optional
  // address: {
  //   street: string
  //   city: string
  // }
}

let person:Person = {
  name: "John Doe",
  age: 4,
  isStudent: false
}
