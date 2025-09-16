import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Text>Edit app/index.tsx to edit this screen.</Text>
			<Image
				source={require("../assets/images/icon.png")}
				style={styles.image}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	icon: {
		width: 100,
		height: 100,
	},
	image: {
		width: 200,
		height: 200,
	},
});
