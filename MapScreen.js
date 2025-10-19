import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen({ navigation, route }) {
    const { lat, lon, name } = route.params;
    const [address, setAddress] = useState(name)
    return (
        <View style={styles.container}>
            <MapView style={{ width: 500, height: 500 }}><Marker
                coordinate={{
                    latitude: lat,
                    longitude: lon
                }}
                title={name}
            /></MapView>
            <Button
                title="Tallenna"
                onPress={() => navigation.navigate('Search', { address })}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        fontSize: 20,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
