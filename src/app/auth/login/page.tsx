// import LoginForm from "@/components/form/auth/LoginForm";

// function LoginPage() {
//   return (
//     <div className="mt-3 flex items-center">
//       <div className="flex-grow">
//         <LoginForm />
//       </div>
//     </div>
//   );
// }

// export default LoginPage;




import LoginForm from "@/components/form/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f6f1eb] flex items-center justify-center">
      <LoginForm />
    </main>
  );
}
