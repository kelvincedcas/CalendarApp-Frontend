import { AuthLayout } from "../layout"
import { Alert, Button, HelperText, Label, TextInput } from "flowbite-react" 
import { ExclamationCircleIcon, EyeIcon, EyeSlashIcon } from "@heroicons/react/16/solid"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import AnimatedContent from "../../blocks/Animations/AnimatedContent/AnimatedContent"
import { useAuthStore, useForm } from "../../hooks"
import { useDispatch } from "react-redux"
import { onSetErrorMessage } from "../../store"
import { Loader } from "../../components"

const formValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
};

const formValidations = {
  name: [(value) => value.length > 0, 'Your name is required.'],
  email: [(value) => value.includes('@'), 'Your email address is invalid.'],
  password: [(value) => value.length > 6, 'Your password must be more than 6 characters long.'],
  confirmPassword: [(value) => value.length > 6, 'Your confirm password must be more that 6 characters long.']
}

export const RegisterPage = () => {

  const [typeInput, setTypeInput] = useState('password');
  const [typeInputConfirm, setTypeInputConfirm] = useState('password');

  const [formSubmitted, setFormSubmitted] = useState(false);

  const {loading, errorMessage, deleteErrorMessage, startRegister} = useAuthStore();

  const dispatch = useDispatch();
  
  const {
    name, 
    email, 
    password, 
    confirmPassword,
    isFormValid, 
    onInputChange, 
    nameValid, 
    emailValid, 
    passwordValid, 
    confirmPasswordValid,
    onResetForm
  } = useForm(formValues, formValidations);
  
  useEffect(() => {
      deleteErrorMessage();
  }, []);

  const onSubmitForm = async (event) => {
    deleteErrorMessage();
    setFormSubmitted(true);
    event.preventDefault();
    if (!isFormValid) return; 
    if (password !== confirmPassword) {
      dispatch(onSetErrorMessage('Passwords are not equal.'));
      return;
    };
    await startRegister(name, email, password);
    onResetForm();
    setFormSubmitted(false);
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
          <h2 className="font-normal text-neutral-700 lg:text-2xl text-xl">Create <span className="text-[#6750a4] font-bold">your account!</span></h2>
          <p className="mb-3 mt-1 text-neutral-400 text-sm">Sign up to access to our CalendarApp</p>
          <form 
            className="flex w-full flex-col gap-2"
            onSubmit={onSubmitForm}
          >
              <div className="overflow-hidden">
                {!!errorMessage && 
                <Alert
                  color={errorMessage === 'Successfully registered user.' ? 'green' : 'failure'}
                  className="flex animate__animated animate__bounceInLeft animate__faster"
                  onDismiss={onCloseAlert}
                >
                  {errorMessage}
                </Alert>}   
              </div>
                        
              <div>
              <div className="mb-1 block">
                <Label htmlFor="name">Your name</Label>
              </div>
              <TextInput 
                id="name" 
                type="text" 
                placeholder="Enter your full name" 
                name="name"
                value={name}
                onChange={onInputChange}
                color={(!!nameValid && formSubmitted) ? 'failure' : 'gray'}
              />
              <div className="overflow-hidden">
                  <HelperText color="failure" className="text-sm flex items-center gap-1 animate__animated animate__bounceInLeft animate__faster" hidden={!!!nameValid || !formSubmitted}>
                    <ExclamationCircleIcon className="size-4"/>
                    {nameValid}
                  </HelperText>
              </div>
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
                color={(!!emailValid && formSubmitted) ? 'failure' : 'gray'}
              />
              <div className="overflow-hidden">
                  <HelperText color="failure" className="text-sm flex items-center gap-1 animate__animated animate__bounceInLeft animate__faster" hidden={!!!emailValid || !formSubmitted}>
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
                    color={!!passwordValid &&  formSubmitted ? 'failure' : 'gray'}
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
                  <HelperText color="failure" className="text-sm flex items-center gap-1 animate__animated animate__bounceInLeft animate__faster" hidden={!!!passwordValid || !formSubmitted}>
                    <ExclamationCircleIcon className="size-4"/>
                    {passwordValid}
                  </HelperText>
                </div>
              </div>
            </div>
            <div>
              <div className="mb-1 block">
                <Label htmlFor="confirm-password">Repeat your password</Label>
              </div>
              <div className="flex flex-col">
                <div className="relative flex items-center w-full justify-end">
                <TextInput 
                  id="confirm-password" 
                  type={typeInputConfirm} 
                  className="w-full" 
                  placeholder="Repeat your password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={onInputChange}
                  color={!!confirmPasswordValid &&  formSubmitted ? 'failure' : 'gray'}
                />
                {
                  typeInputConfirm === 'password'
                  ? <EyeIcon 
                      className="size-7 rounded-md absolute right-2 hover:cursor-pointer hover:bg-neutral-200 p-1 transition-colors duration-200"
                      onClick={() => setTypeInputConfirm('text')}
                    />
                  : <EyeSlashIcon 
                      className="size-7 rounded-md absolute right-2 hover:cursor-pointer hover:bg-neutral-200 p-1 transition-colors duration-200"
                      onClick={() => setTypeInputConfirm('password')}
                    />
                }
                </div>
                <div className="overflow-hidden">
                  <HelperText color="failure" className="text-sm flex items-center gap-1 animate__animated animate__bounceInLeft animate__faster" hidden={!!!confirmPasswordValid || !formSubmitted}>
                    <ExclamationCircleIcon className="size-4"/>
                    {confirmPasswordValid}
                  </HelperText>
                </div>
              </div>
            </div>
            <Button 
              type="submit"
              className="transition-colors duration-200 my-3"
              disabled={loading}
            >
              {loading ? <Loader/> : 'Sign Up' }
            </Button>
          </form>
          <Link 
            className="mt-4 text-neutral-400 text-sm hover:text-neutral-800 group/item transition-colors duration-200"
            to='/auth/login'
          >Don't have an account? 
          <span className="font-semibold text-[#6750a4] group-hover/item:text-neutral-800 transition-colors duration-200"> Sign In</span></Link>
        </>
      </AnimatedContent>
    </AuthLayout>
  )
}
