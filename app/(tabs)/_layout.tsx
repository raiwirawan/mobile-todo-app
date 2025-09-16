import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs>
			<Tabs.Screen name="Home" />
			<Tabs.Screen name="Contact" />
			<Tabs.Screen name="Todo" />
			<Tabs.Screen name="About" />
		</Tabs>
	);
}
