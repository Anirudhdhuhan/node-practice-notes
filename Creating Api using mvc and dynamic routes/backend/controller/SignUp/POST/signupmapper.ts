import bcrypt from "bcrypt";

type SignUpCredentails = {
  Name: string;
  Email: string;
  Username: string;
  Password: string;
  ReType_Password: string;
  Role: {label:string, value:string};
};

type SignUp = {
  Name: string;
  Email: string;
  Username: string;
  Password: string;
  Role: string;
};

export default async function signUpMapper(data: SignUpCredentails) {

  const salt = await bcrypt.genSalt(10); // 10 = rounds (strength)
  const hashedPassword = await bcrypt.hash(data.Password, salt); // Hash password with salt

  console.log("Hashed", hashedPassword);
  console.log("Original", data.Password);

  const newData: SignUp = {
    Name: data.Name,
    Email: data.Email,
    Username: data.Username,
    Password: hashedPassword,
    Role: data.Role.label,
  };
  return newData;
}
