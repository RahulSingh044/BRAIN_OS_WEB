import PreRegister from '@/components/Pre-Register';
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Pre-register",
  "Register your interest in Brain OS and get updates about the private beta and verified desktop releases for Windows, macOS, and Linux.",
  "/pre-register",
);

export default function PreRegisterPage() {
  return <PreRegister />;
}
