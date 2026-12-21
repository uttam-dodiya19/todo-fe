import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthLayout from "@/components/AuthLayout";
import FormTextField from "@/components/common/FormTextField/FormTextField";
import { useAuth } from "@/hooks/useAuth";
import { loginUser } from "@/services/authService";
import { loginSchema, type LoginFormData } from "@/utils/authValidation";
import { getApiErrorMessage } from "@/utils/axiosInstance";
import { ROUTES } from "@/utils/constants";

export default function LoginPage() {
  const { login } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormData) => {
    try {
      const { data } = await loginUser(values);
      login(data); // GuestRoute then redirects to /todos
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <AuthLayout
      title="Sign in to TaskFlow"
      submitLabel="Sign in"
      loading={isSubmitting}
      onSubmit={handleSubmit(onSubmit)}
      footer={
        <>
          No account?{" "}
          <Link to={ROUTES.REGISTER} className="text-pen underline">
            Create one
          </Link>
        </>
      }
    >
      <FormTextField
        name="email"
        control={control}
        label="Email"
        type="email"
        autoComplete="username"
        required
      />
      <FormTextField
        name="password"
        control={control}
        label="Password"
        type="password"
        autoComplete="current-password"
        required
      />
    </AuthLayout>
  );
}
