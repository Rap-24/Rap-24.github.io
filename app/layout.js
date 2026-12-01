export const metadata = {
  title: 'NextJS Homework',
  description: 'React with NextJS assignment',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
