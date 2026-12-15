import logo from '../assets/LogoM.png';
import FormComponent from '../components/FormComponent';

const SignUp = () => {
  return (
    <div>
      <div className="Form Container">
        <div className="min-h-screen flex flex-col mt-20 mb-10 items-center justify-start gap-4 p-4">
          <img className="h-48 w-96 object-scale-down" src={logo} alt="Logo" />
          <FormComponent />
        </div>
      </div>
    </div>
  );
};

export default SignUp;
