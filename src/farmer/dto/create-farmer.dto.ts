import { IsEmail, IsNotEmpty, IsString, Length, matches, Matches } from 'class-validator';

export class CreateFarmerDto {

  @IsNotEmpty({message:"name mandatory"})
  @IsString()
  @Matches(/^[A-Za-z\s]+$/,{                       //
    message:"number not accepted",
  })
  name: string;

  @IsEmail()
  @Matches(/@gmail\.com$/, {
    message: 'Gmail id allow',
  })
  email: string;

  @Matches(/^[0-9]{10}$/, {
    message: 'Mobile number 10 digit ',
  })
  mobile: string;

  @Length(6)
  username: string;

  
  @Matches(
  /^(?=(?:.*[A-Z]){2,})(?=(?:.*[!@#$%^&*]){2,})[A-Za-z\d!@#$%^&*]{8}$/,
  {
    message:
      'Password must be exactly 8 characters, include 2 capital letters and 2 special characters',
  },
)
password: string;

  
}