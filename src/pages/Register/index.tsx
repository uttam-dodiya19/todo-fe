import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthLayout from "@/components/AuthLayout";
import FormTextField from "@/components/common/FormTextField/FormTextField";
import { useAuth } from "@/hooks/useAuth";
import { registerUser } from "@/services/authService";
import { registerSchema, type RegisterFormData } from "@/utils/authValidation";
import { getApiErrorMessage } from "@/utils/axiosInstance";
import { ROUTES } from "@/utils/constants";

export default function RegisterPage() {
  const { login } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (values: RegisterFormData) => {
    try {
      const { data } = await registerUser(values);
      login(data); // GuestRoute then redirects to /todos
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      submitLabel="Create account"
      loading={isSubmitting}
      onSubmit={handleSubmit(onSubmit)}
      footer={
        <>
          Already registered?{" "}
          <Link to={ROUTES.LOGIN} className="text-pen underline">
            Sign in
          </Link>
        </>
      }
    >
      <FormTextField
        name="name"
        control={control}
        label="Name"
        autoComplete="name"
        required
      />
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
        autoComplete="new-password"
        required
      />
    </AuthLayout>
  );
}
