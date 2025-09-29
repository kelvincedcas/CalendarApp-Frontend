import { Alert, Button, CloseIcon, HelperText, Label, TextInput } from "flowbite-react"
import { AuthLayout } from "../layout"
import { ExclamationCircleIcon, EyeIcon, EyeSlashIcon } from "@heroicons/react/16/solid"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import AnimatedContent from "../../blocks/Animations/AnimatedContent/AnimatedContent";
import { useAuthStore, useForm } from "../../hooks"
import { Loader } from "../../components"

const formValues = {
  email: '',
  password: ''
};

const formValidations = {
  email: [(value) => value.includes('@'), 'Your email address is invalid.'],
  password: [(value) => value.length > 6, 'Your password must be more than 6 characters long.'],
};

export const LoginPage = () => {

  const [typeInput, setTypeInput] = useState('password');
  const [formSubmited, setFormSubmited] = useState(false);

  const {email, password, formState, onInputChange, emailValid, passwordValid, isFormValid} = useForm(formValues, formValidations);
 
  const {loading, errorMessage, startLogin, deleteErrorMessage} = useAuthStore();

  useEffect(() => {
    deleteErrorMessage();
  
  }, [formState]);

  const onSubmitForm = async (event) => {
    event.preventDefault();
    setFormSubmited(true);
    if(!isFormValid) return;
    await startLogin(email, password);
  };

  const onCloseAlert = () => {
    deleteErrorMessage();
  };

  return (
    <AuthLayout>
      <AnimatedContent
        distance={100}
        direction="horizontal"
        reverse={false}
        duration={0.5}
        ease="power3.out"
        initialOpacity={0.2}
        animateOpacity
        scale={1}
        threshold={0.2}
        delay={0}
      >
      <>
        <h2 className="font-bold text-2xl md:text-xl lg:text-2xl  text-[#6750a4]"><span className="font-normal text-neutral-700">Hi, </span>Welcome back! 👋</h2>
        <p className="mb-3 mt-1 text-neutral-400 text-sm">Please, enter your credentials</p>
        <form 
          className="flex w-full flex-col gap-2"
          onSubmit={onSubmitForm}
        >
          <div className="overflow-hidden">
            {!!errorMessage && 
            <Alert
              color="failure"
              className="flex animate__animated animate__bounceInLeft animate__faster"
              onDismiss={onCloseAlert}
            >
              {errorMessage}
            </Alert>}   
          </div>
          
          <div>
            <div className="mb-1 block">
              <Label htmlFor="email">Your email</Label>
            </div>
            <TextInput 
              id="email" 
              type="email" 
              placeholder="name@mail.com" 
              name="email"
              value={email}
              onChange={onInputChange}
              color={!!emailValid &&  formSubmited ? 'failure' : 'gray'}
            />
              <div className="overflow-hidden">
                  <HelperText color="failure" className="text-sm flex items-center gap-1 animate__animated animate__bounceInLeft animate__faster" hidden={!!!emailValid || !formSubmited}>
                  <ExclamationCircleIcon className="size-4"/>
                  {emailValid}
              </HelperText>
              </div>
          </div>
          <div>
            <div className="mb-1 block">
              <Label htmlFor="password">Your password</Label>
            </div>
            <div className="flex flex-col">
              <div className="relative flex items-center w-full justify-end">
                <TextInput 
                  id="password" 
                  type={typeInput} 
                  className="w-full" 
                  placeholder="Enter your password"
                  name="password"
                  value={password}
                  onChange={onInputChange}
                  color={!!passwordValid &&  formSubmited ? 'failure' : 'gray'}
                />
                {
                  typeInput === 'password'
                  ? <EyeIcon 
                      className="size-7 rounded-md absolute right-2 hover:cursor-pointer hover:bg-neutral-200 p-1 transition-colors duration-200"
                      onClick={() => setTypeInput('text')}
                    />
                  : <EyeSlashIcon 
                      className="size-7 rounded-md absolute right-2 hover:cursor-pointer hover:bg-neutral-200 p-1 transition-colors duration-200"
                      onClick={() => setTypeInput('password')}
                    />
                }            
              </div>
              <div className="overflow-hidden">
                <HelperText color="failure" className="text-sm flex items-center gap-1 animate__animated animate__bounceInLeft animate__faster" hidden={!!!passwordValid || !formSubmited}>
                  <ExclamationCircleIcon className="size-4"/>
                  {passwordValid}
                </HelperText>
              </div>
            </div>
          </div>
          <Button 
            type="submit"
            className="transition-colors duration-200 my-2"
            disabled={loading}
          >
            {loading ? <Loader/> : 'Sign In' }
          </Button>
        </form>
        <Link 
          className="text-neutral-400 text-sm hover:text-neutral-800 group/item transition-colors duration-200"
          to='/auth/register'
        >Don't have an account? 
        <span className="font-semibold text-[#6750a4] group-hover/item:text-neutral-800 transition-colors duration-200"> Register</span></Link>
      </>
      </AnimatedContent>
    </AuthLayout>
  )
}
