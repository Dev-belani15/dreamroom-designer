import "@fontsource-variable/nunito";
import "./style.css";
import "./canvas.css";
export const metadata = {
  title: "DreamRoom Designer",
  description: "Decorate your own little isometric world.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
