export const metadata = { title: "Axelior" }
export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="es">
			<body style={{ margin: 0, background: "#0a0a0a", color: "#fafafa" }}>{children}</body>
		</html>
	)
}
