export default function RootLayout({ children }) {
    // the 'children' here is the component that we are exporting from the page.jsx
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}