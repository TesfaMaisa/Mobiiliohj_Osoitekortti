import { StyleSheet, View, FlatList } from 'react-native';
import { Button, TextInput, Text, Card, IconButton } from 'react-native-paper';
import { useState, useEffect } from 'react';

export default function SearchScreen({ navigation, route }) {
    const [savedAddress, setSavedAddress] = useState("")
    console.log(savedAddress)
    const [location, setLocation] = useState(null)
    const [lat, setLat] = useState(0)
    const [lon, setLon] = useState(0)
    const [name, setName] = useState("")
    const [repo, setRepo] = useState([]);
    useEffect(() => {
        if (route.params?.address) {
            setSavedAddress(route.params.address); // Set the address into the input field
        }
    }, [route.params?.address]);

    function searchAddress() {
        fetch(`https://geocode.maps.co/search?q=${location}&api_key=68cef4b8448c8051789049buib1c5f0`)
            .then(response => {
                if (!response.ok)
                    throw new Error("Fetching error" + response.statusText)
                return response.json()
            })
            .then(data => {
                const fetchedLat = parseFloat(data[1].lat);
                const fetchedLon = parseFloat(data[1].lon);
                const fetchedName = data[1].display_name;
                navigation.navigate('Map', {
                    lat: fetchedLat,
                    lon: fetchedLon,
                    name: fetchedName,
                })
            })
            .catch(err => console.error(err))
    }

    return (
        <View style={styles.container}>
            <View style={{ marginBottom: 400 }}>
                <TextInput style={{ width: "100%", marginBottom: 5 }} placeholder='Kirjoita osoite' value={location} onChangeText={Text => setLocation(Text)}></TextInput>
                <Button
                    mode='outlined'
                    icon="search-web"
                    title="Etsi"
                    onPress={() => searchAddress()}
                >Etsi</Button>
                {savedAddress !== "" && (
                    <FlatList
                        data={[savedAddress]}
                        renderItem={({ item }) => (
                            <Card mode='outlined' style={{ width: '100%', marginTop: 10, marginBottom: 10 }}>
                                <Card.Content>
                                    <Text variant='bodyMedium'>{item}</Text>
                                </Card.Content>
                            </Card>
                        )}
                    />
                )}

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        fontSize: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
});
