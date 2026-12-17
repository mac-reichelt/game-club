import LoginForm from "./LoginForm";
import { isSignupAvailable } from "@/lib/signupAvailability";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return <LoginForm signupEnabled={isSignupAvailable()} />;
}
