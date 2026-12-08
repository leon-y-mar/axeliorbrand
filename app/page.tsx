import { Pinch } from "@/components/textures/pinch"
export default function Home() {
	return (
		<main style={{ width: "100%", height: "100vh", background: "#0a0a0a" }}>
			<section style={{ position: "relative", width: "100%", height: "100%" }}>
				<Pinch tokens={{ "--texture-ink": "#fafafa", "--texture-field": "#0a0a0a" }} />
			</section>
		</main>
	)
}
