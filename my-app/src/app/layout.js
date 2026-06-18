import { getNavigationTree } from "@/lib/autoNav";
import ClientLayout from "./client-layout";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
  title: {
    template: "%s | Vipassana Research Institute",
    default: "Vipassana Research Institute",
  },
  description: "Vipassana Research Institute",
  // favicon:  "\vecel.svg"
};

export default function RootLayout({ children }) {
  const menuData = getNavigationTree();

  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ClientLayout menuData={menuData}>{children}</ClientLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
